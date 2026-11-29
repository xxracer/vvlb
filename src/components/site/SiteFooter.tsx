'use client';

import { usePathname } from 'next/navigation';

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Viva+La+Beauty,+15315+Southwest+Fwy,+Sugar+Land,+TX+77478&destination_place_id=ChIJK6tHHNTnQIYRcJ8W5BN6-jg';

export default function SiteFooter() {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, '') || '/';

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-intro">
            <a aria-label="Viva La Beauty Wax home" className="brand" href="/">
              <span className="brand-image">
                <img
                  alt=""
                  decoding="async"
                  height="256"
                  sizes="107px"
                  src="/assets/viva-logo-256.webp"
                  srcSet="/assets/viva-logo-256.webp 256w, /assets/viva-logo-512.webp 512w"
                  width="256"
                />
              </span>
              <span className="brand-wordmark">
                Viva La Beauty<span>Waxing Studio</span>
              </span>
            </a>
            <p>Private waxing studio in Sugar Land, Texas. By appointment only.</p>
          </div>
          <div className="footer-column">
            <h2>Visit the Studio</h2>
            <a href={DIRECTIONS_URL}>
              15315 Southwest Fwy, Suite 192
              <br />
              Sugar Land, TX 77478
            </a>
            <a href="tel:+18323161814">(832) 316-1814</a>
            <p className="footer-hours">
              Inside Image Salon Studios
              <br />
              Mon–Fri 9 AM–9 PM
              <br />
              Sat 7 AM–7 PM · Sun 8 AM–7 PM
              <br />
              By appointment only
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <a
              href="/services"
              aria-current={normalizedPath === '/services' ? 'page' : undefined}
            >
              Services &amp; Prices
            </a>
            <a href="/#memberships">Memberships</a>
            <a
              href="/about"
              aria-current={normalizedPath === '/about' ? 'page' : undefined}
            >
              Meet Vanessa
            </a>
            <a href="/#testimonials">Client Reviews</a>
            <a
              href="/brazilian-wax-sugar-land"
              aria-current={
                normalizedPath === '/brazilian-wax-sugar-land' ? 'page' : undefined
              }
            >
              Women’s Brazilian
            </a>
            <a
              href="/mens-brazilian-wax-sugar-land"
              aria-current={
                normalizedPath === '/mens-brazilian-wax-sugar-land' ? 'page' : undefined
              }
            >
              Men’s Brazilian
            </a>
          </div>
          <div className="footer-column">
            <h2>Follow Us</h2>
            <a href="https://www.instagram.com/vivalabeautywax/">Instagram</a>
            <a href="https://www.facebook.com/vanessa.avellaneda.257916">Facebook</a>
            <a href="https://www.tiktok.com/@vivalabeautywax2025">TikTok</a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© 2026 Viva La Beauty. All rights reserved.</small>
          <nav aria-label="Policies">
            <a
              href="/terms-of-service"
              aria-current={
                normalizedPath === '/terms-of-service' ? 'page' : undefined
              }
            >
              Terms of Service
            </a>
            <a
              href="/privacy-policy"
              aria-current={
                normalizedPath === '/privacy-policy' ? 'page' : undefined
              }
            >
              Privacy Policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
