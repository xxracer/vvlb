'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/site/Icon';

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Viva+La+Beauty,+15315+Southwest+Fwy,+Sugar+Land,+TX+77478&destination_place_id=ChIJK6tHHNTnQIYRcJ8W5BN6-jg';

export default function SiteHeader() {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, '') || '/';
  const mobileNavRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (mobileNavRef.current) {
      mobileNavRef.current.open = false;
    }
  }, [normalizedPath]);

  useEffect(() => {
    const mobileNav = mobileNavRef.current;
    if (!mobileNav) return;

    const handleClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('a')) mobileNav.open = false;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileNav.open) {
        mobileNav.open = false;
        mobileNav.querySelector('summary')?.focus();
      }
    };

    mobileNav.addEventListener('click', handleClick);
    mobileNav.addEventListener('keydown', handleKeyDown);

    return () => {
      mobileNav.removeEventListener('click', handleClick);
      mobileNav.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="announcement">
        <a href="/#awards">
          <Icon name="sparkle" /> Houston’s Best Gold Winner{' '}
          <span aria-hidden="true">·</span> 2025 &amp; 2026
        </a>
      </div>
      <header className="site-header">
        <div className="header-contact">
          <div className="wrap header-contact-row">
            <a className="header-phone" href="tel:+18323161814">
              <span>Call to book</span> <strong>(832) 316-1814</strong>
            </a>
            <a
              className="header-address"
              href={DIRECTIONS_URL}
              aria-label="Get directions to 15315 Southwest Fwy, Suite 192, Sugar Land, TX 77478"
            >
              <Icon name="pin" />
              <span>
                15315 Southwest Fwy, Suite 192
                <span className="address-city">Sugar Land, TX 77478</span>
              </span>
            </a>
          </div>
        </div>
        <div className="wrap header-row">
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
          <nav aria-label="Main navigation" className="desktop-nav">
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
            <a href="/#testimonials">Reviews</a>
            <a href="/#faq">FAQ</a>
          </nav>
          <a
            className="button button-small header-book"
            href="https://vivalabeautywax.glossgenius.com/services"
          >
            Book Now
            <Icon name="arrow-up-right" />
          </a>
          <details className="mobile-nav" ref={mobileNavRef}>
            <summary aria-label="Toggle navigation">
              <Icon name="menu" />
              <Icon name="close" />
            </summary>
            <nav aria-label="Mobile navigation">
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
              <a href="/#testimonials">Reviews</a>
              <a href="/#faq">FAQ</a>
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
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
