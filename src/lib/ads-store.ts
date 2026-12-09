import { promises as fs } from 'fs';
import path from 'path';

export type AdsState = {
  enabled: boolean;
  updatedAt: string | null;
};

export type SiteState = {
  enabled: boolean;
  updatedAt: string | null;
};

const DEFAULT_ADS_STATE: AdsState = { enabled: false, updatedAt: null };
const DEFAULT_SITE_STATE: SiteState = { enabled: true, updatedAt: null };
const DEFAULT_FILE = '.data/ads-state.json';
const SITE_READ_TIMEOUT_MS = 1_500;
const SITE_CACHE_MAX_AGE_MS = 60_000;

let siteCache: { state: SiteState; at: number } | null = null;
let lastSiteErrorLogAt = 0;

type FileState = {
  enabled: boolean;
  updatedAt: string | null;
  siteEnabled: boolean;
  siteUpdatedAt: string | null;
};

const DEFAULT_FILE_STATE: FileState = {
  enabled: false,
  updatedAt: null,
  siteEnabled: true,
  siteUpdatedAt: null,
};

type AdsRow = {
  enabled: boolean;
  updated_at: string | Date | null;
};

type SiteRow = {
  site_enabled: boolean;
  site_updated_at: string | Date | null;
};

function getDatabaseUrl(): string | null {
  if (process.env.ADS_DISABLE_DB === '1') return null;

  const value =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    '';
  return value.trim() || null;
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseUrl() !== null;
}

function toIsoString(value: string | Date | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error('ads-store: database timeout')),
      ms
    );
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

function stateFilePath(): string {
  return path.resolve(process.cwd(), process.env.ADS_STATE_FILE || DEFAULT_FILE);
}

async function readFileState(): Promise<FileState> {
  try {
    const raw = await fs.readFile(stateFilePath(), 'utf8');
    const parsed = JSON.parse(raw) as Partial<FileState>;
    if (typeof parsed.enabled !== 'boolean') return DEFAULT_FILE_STATE;

    return {
      enabled: parsed.enabled,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      siteEnabled:
        typeof parsed.siteEnabled === 'boolean' ? parsed.siteEnabled : true,
      siteUpdatedAt:
        typeof parsed.siteUpdatedAt === 'string' ? parsed.siteUpdatedAt : null,
    };
  } catch {
    return DEFAULT_FILE_STATE;
  }
}

async function updateFileState(
  patch: { enabled?: boolean; siteEnabled?: boolean }
): Promise<FileState> {
  const current = await readFileState();
  const now = new Date().toISOString();
  const next: FileState = {
    enabled: patch.enabled ?? current.enabled,
    updatedAt: patch.enabled === undefined ? current.updatedAt : now,
    siteEnabled: patch.siteEnabled ?? current.siteEnabled,
    siteUpdatedAt: patch.siteEnabled === undefined ? current.siteUpdatedAt : now,
  };

  const file = stateFilePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(next, null, 2), 'utf8');
  return next;
}

let tableReady: Promise<void> | null = null;

async function getSql(timeoutMs: number = 5_000) {
  const url = getDatabaseUrl();
  if (!url) throw new Error('No database URL configured.');
  const { neon } = await import('@neondatabase/serverless');
  return neon(url, {
    fetchOptions: { signal: AbortSignal.timeout(timeoutMs) },
  });
}

async function ensureTable(sql: any): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS ads_settings (
      id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
      enabled boolean NOT NULL DEFAULT false,
      updated_at timestamptz NOT NULL DEFAULT now(),
      site_enabled boolean NOT NULL DEFAULT true,
      site_updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`
    ALTER TABLE ads_settings
    ADD COLUMN IF NOT EXISTS site_enabled boolean NOT NULL DEFAULT true
  `;
  await sql`
    ALTER TABLE ads_settings
    ADD COLUMN IF NOT EXISTS site_updated_at timestamptz NOT NULL DEFAULT now()
  `;
  await sql`
    INSERT INTO ads_settings (id, enabled)
    VALUES (1, false)
    ON CONFLICT (id) DO NOTHING
  `;
}

async function prepareDatabase(sql: any): Promise<void> {
  if (!tableReady) {
    tableReady = ensureTable(sql).catch((error) => {
      tableReady = null;
      throw error;
    });
  }
  await tableReady;
}

export type AdsStateResult = {
  state: AdsState;
  available: boolean;
};

export type SiteStateResult = {
  state: SiteState;
  available: boolean;
};

export async function getAdsStateResult(): Promise<AdsStateResult> {
  if (!isDatabaseConfigured()) {
    const file = await readFileState();
    return {
      state: { enabled: file.enabled, updatedAt: file.updatedAt },
      available: true,
    };
  }

  try {
    const sql = await getSql();
    await prepareDatabase(sql);
    const rows = (await sql`
      SELECT enabled, updated_at
      FROM ads_settings
      WHERE id = 1
    `) as AdsRow[];
    const row = rows[0];
    return {
      state: {
        enabled: Boolean(row?.enabled),
        updatedAt: toIsoString(row?.updated_at ?? null),
      },
      available: true,
    };
  } catch (error) {
    console.error('ads-store: failed to read state from database', error);
    return { state: DEFAULT_ADS_STATE, available: false };
  }
}

export async function getAdsState(): Promise<AdsState> {
  return (await getAdsStateResult()).state;
}

export function siteStateFromRow(row: SiteRow | undefined): SiteStateResult {
  if (!row) {
    return { state: DEFAULT_SITE_STATE, available: false };
  }

  return {
    state: {
      enabled: Boolean(row.site_enabled),
      updatedAt: toIsoString(row.site_updated_at ?? null),
    },
    available: true,
  };
}

export async function getSiteStateResult(): Promise<SiteStateResult> {
  if (!isDatabaseConfigured()) {
    const file = await readFileState();
    return {
      state: { enabled: file.siteEnabled, updatedAt: file.siteUpdatedAt },
      available: true,
    };
  }

  try {
    const rows = await withTimeout(
      (async () => {
        const sql = await getSql(SITE_READ_TIMEOUT_MS);
        await prepareDatabase(sql);
        return (await sql`
          SELECT site_enabled, site_updated_at
          FROM ads_settings
          WHERE id = 1
        `) as SiteRow[];
      })(),
      SITE_READ_TIMEOUT_MS
    );

    const result = siteStateFromRow(rows[0]);
    if (result.available) {
      siteCache = { state: result.state, at: Date.now() };
    }
    return result;
  } catch (error) {
    if (Date.now() - lastSiteErrorLogAt > 60_000) {
      lastSiteErrorLogAt = Date.now();
      console.error('ads-store: failed to read site state from database', error);
    }

    const cachedState =
      siteCache && Date.now() - siteCache.at < SITE_CACHE_MAX_AGE_MS
        ? siteCache.state
        : DEFAULT_SITE_STATE;
    return { state: cachedState, available: false };
  }
}

export async function setAdsState(enabled: boolean): Promise<AdsState> {
  if (!isDatabaseConfigured()) {
    const file = await updateFileState({ enabled });
    return { enabled: file.enabled, updatedAt: file.updatedAt };
  }

  const sql = await getSql();
  await prepareDatabase(sql);
  const rows = (await sql`
    INSERT INTO ads_settings (id, enabled, updated_at)
    VALUES (1, ${enabled}, now())
    ON CONFLICT (id) DO UPDATE
      SET enabled = EXCLUDED.enabled, updated_at = now()
    RETURNING enabled, updated_at
  `) as AdsRow[];

  const row = rows[0];
  return {
    enabled: Boolean(row?.enabled),
    updatedAt: toIsoString(row?.updated_at ?? null),
  };
}

export async function setSiteState(enabled: boolean): Promise<SiteState> {
  if (!isDatabaseConfigured()) {
    const file = await updateFileState({ siteEnabled: enabled });
    return { enabled: file.siteEnabled, updatedAt: file.siteUpdatedAt };
  }

  const sql = await getSql();
  await prepareDatabase(sql);
  const rows = (await sql`
    INSERT INTO ads_settings (id, enabled, site_enabled, site_updated_at)
    VALUES (1, false, ${enabled}, now())
    ON CONFLICT (id) DO UPDATE
      SET site_enabled = EXCLUDED.site_enabled, site_updated_at = now()
    RETURNING site_enabled, site_updated_at
  `) as SiteRow[];

  const row = rows[0];
  return {
    enabled: Boolean(row?.site_enabled),
    updatedAt: toIsoString(row?.site_updated_at ?? null),
  };
}
