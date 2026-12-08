import { promises as fs } from 'fs';
import path from 'path';

export type AdsState = {
  enabled: boolean;
  updatedAt: string | null;
};

const DEFAULT_STATE: AdsState = { enabled: false, updatedAt: null };
const DEFAULT_FILE = '.data/ads-state.json';

type SettingRow = {
  enabled: boolean;
  updated_at: string | Date | null;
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

function stateFilePath(): string {
  return path.resolve(process.cwd(), process.env.ADS_STATE_FILE || DEFAULT_FILE);
}

async function readFileState(): Promise<AdsState> {
  try {
    const raw = await fs.readFile(stateFilePath(), 'utf8');
    const parsed = JSON.parse(raw) as Partial<AdsState>;
    if (typeof parsed.enabled !== 'boolean') return DEFAULT_STATE;
    return {
      enabled: parsed.enabled,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

async function writeFileState(enabled: boolean): Promise<AdsState> {
  const file = stateFilePath();
  await fs.mkdir(path.dirname(file), { recursive: true });
  const state: AdsState = { enabled, updatedAt: new Date().toISOString() };
  await fs.writeFile(file, JSON.stringify(state, null, 2), 'utf8');
  return state;
}

let tableReady: Promise<void> | null = null;

async function getSql() {
  const url = getDatabaseUrl();
  if (!url) throw new Error('No database URL configured.');
  const { neon } = await import('@neondatabase/serverless');
  return neon(url, {
    fetchOptions: { signal: AbortSignal.timeout(5_000) },
  });
}

async function ensureTable(sql: any): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS ads_settings (
      id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
      enabled boolean NOT NULL DEFAULT false,
      updated_at timestamptz NOT NULL DEFAULT now()
    )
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

export async function getAdsStateResult(): Promise<AdsStateResult> {
  if (!isDatabaseConfigured()) {
    return { state: await readFileState(), available: true };
  }

  try {
    const sql = await getSql();
    await prepareDatabase(sql);
    const rows = (await sql`
      SELECT enabled, updated_at
      FROM ads_settings
      WHERE id = 1
    `) as SettingRow[];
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
    return { state: DEFAULT_STATE, available: false };
  }
}

export async function getAdsState(): Promise<AdsState> {
  return (await getAdsStateResult()).state;
}

export async function setAdsState(enabled: boolean): Promise<AdsState> {
  if (!isDatabaseConfigured()) return writeFileState(enabled);

  const sql = await getSql();
  await prepareDatabase(sql);
  const rows = (await sql`
    INSERT INTO ads_settings (id, enabled, updated_at)
    VALUES (1, ${enabled}, now())
    ON CONFLICT (id) DO UPDATE
      SET enabled = EXCLUDED.enabled, updated_at = now()
    RETURNING enabled, updated_at
  `) as SettingRow[];

  const row = rows[0];
  return {
    enabled: Boolean(row?.enabled),
    updatedAt: toIsoString(row?.updated_at ?? null),
  };
}
