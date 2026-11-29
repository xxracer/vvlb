import type { Metadata } from 'next';
import Icon from '@/components/site/Icon';
import { buildPageJsonLd, SITE_URL } from '@/lib/schema';

const PAGE_TITLE = 'Brazilian Wax in Sugar Land, TX | Women’s Waxing | Viva La Beauty';
const PAGE_DESCRIPTION =
  'Explore women’s Brazilian waxing in Sugar Land: 15-minute appointments, first-visit and maintenance prices, preparation and aftercare. Book with Vanessa online.';
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Viva+La+Beauty,+15315+Southwest+Fwy,+Sugar+Land,+TX+77478&destination_place_id=ChIJK6tHHNTnQIYRcJ8W5BN6-jg';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/brazilian-wax-sugar-land/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/brazilian-wax-sugar-land/`,
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function WomensBrazilianPage() {
  const jsonLd = buildPageJsonLd({
    path: '/brazilian-wax-sugar-land/',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    extraGraph: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/brazilian-wax-sugar-land/#service`,
        name: 'Women’s Brazilian Waxing',
        serviceType: 'Brazilian waxing',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'City', name: 'Sugar Land' },
        url: `${SITE_URL}/brazilian-wax-sugar-land/`,
      },
    ],
  });

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="service-hero section-pad">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Women’s Brazilian</span>
          </nav>
          <div className="service-hero-grid">
            <div>
              <p className="eyebrow">Our signature speed wax</p>
              <h1>
                Women’s Brazilian Wax
                <br />
                <em>in Sugar Land</em>
              </h1>
              <p className="service-intro">
                A thorough Brazilian with Vanessa, in a private Sugar Land studio. Choose a first
                visit or the maintenance option that matches your time between waxes.
              </p>
              <div className="hero-actions">
                <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
                  Book Women’s Brazilian{' '}
                  <span aria-hidden="true">
                    <Icon name="arrow-up-right" />
                  </span>
                </a>
                <a className="text-link" href="#pricing">
                  View prices
                </a>
              </div>
              <p className="service-location">15-minute standard appointments · Suite 192</p>
            </div>
            <div className="service-hero-photo">
              <figure className="service-photo womens-coverage">
                <img
                  alt="Photo of a woman in black bikini briefs with an outline marking front Brazilian wax coverage"
                  decoding="async"
                  fetchPriority="high"
                  height="1200"
                  src="/assets/womens-brazilian-photo.webp"
                  width="855"
                />
                <svg aria-hidden="true" className="coverage-outline" viewBox="0 0 640 480">
                  <path d="M 166 128 C 208 200 385 249 520 287 L 516 299 C 439 307 368 307 320 332 Q 300 343 291 321 C 251 255 185 215 164 177 Q 152 156 166 128 Z" />
                </svg>
                <span className="service-feature">Signature</span>
              </figure>
              <p className="image-note">Front coverage guide. See service details below.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad service-information">
        <div className="wrap content-grid">
          <div>
            <p className="eyebrow">Your service</p>
            <h2>What’s included</h2>
            <p>
              A Brazilian removes hair across the bikini area, including the labia and butt strip.
              It covers more than the hair outside a swimsuit’s edges.
            </p>
            <p>
              Bikini Line tidies the edges; Bikini Full covers the front and excludes the butt
              strip. Choose the service that matches the coverage you want.
            </p>
            <a className="text-link" href="https://vivalabeautywax.glossgenius.com/contact">
              Ask Vanessa about your service <Icon name="arrow-right" />
            </a>
          </div>
          <div className="price-panel" id="pricing">
            <h2>Prices &amp; timing</h2>
            <table>
              <caption>Standard women’s Brazilian</caption>
              <thead>
                <tr>
                  <th scope="col">Visit</th>
                  <th scope="col">Price</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">New client</th>
                  <td>$70</td>
                  <td>15 min</td>
                </tr>
                <tr>
                  <th scope="row">3–4 weeks</th>
                  <td>$55</td>
                  <td>15 min</td>
                </tr>
                <tr>
                  <th scope="row">5+ weeks</th>
                  <td>$65</td>
                  <td>15 min</td>
                </tr>
              </tbody>
            </table>
            <p className="small-note">
              Listed in GlossGenius on November 15, 2026. Review current prices, deposits and
              availability when booking.
            </p>
            <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
              Choose your appointment{' '}
              <span aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap content-grid">
          <div>
            <p className="eyebrow">Your first visit</p>
            <h2>Know what to expect.</h2>
          </div>
          <div>
            <p>
              For your first visit, select the new-client Brazilian. Before starting, tell Vanessa
              about your previous waxing experience, skin sensitivities and the result you want. She
              can explain the process and answer questions so you know what to expect.
            </p>
            <p>
              The standard booking is 15 minutes. Comfort varies from person to person, and you can
              ask for a pause. First-time Brazilian bookings also include aftercare samples, as
              listed in the booking menu.
            </p>
            <p>
              Meet <a href="/about">Vanessa Avellaneda</a>, your waxing specialist.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad care-section">
        <div className="wrap">
          <p className="eyebrow">Before &amp; after</p>
          <h2>A little preparation.</h2>
          <div className="content-grid care-grid">
            <div>
              <h3>Before your wax</h3>
              <p>
                Let hair reach about ¼ inch and arrive with clean, dry skin. Wear loose clothing.
                Tell Vanessa about skin sensitivities, products and medications before your
                appointment.
              </p>
            </div>
            <div>
              <h3>After your wax</h3>
              <p>
                After waxing, avoid hot baths and showers, wear loose clothing and use a
                non-comedogenic moisturizer. Ask Vanessa when to resume your usual products. If
                redness or swelling lasts more than two days, consult a dermatologist.
              </p>
            </div>
          </div>
          <p className="small-note">
            General skin-care guidance:{' '}
            <a href="https://www.aad.org/public/everyday-care/skin-care-basics/hair/how-to-wax">
              American Academy of Dermatology
            </a>
            . Ask Vanessa about your individual routine.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap service-faq">
          <p className="eyebrow">Good to know</p>
          <h2>Women’s Brazilian FAQs</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>
                How is a Brazilian different from a bikini wax?
                <Icon name="plus" />
              </summary>
              <p>
                A Brazilian includes the front intimate area and butt strip. Bikini Line focuses on
                hair along the outer edges, while Bikini Full excludes the butt strip.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Which maintenance price should I choose?
                <Icon name="plus" />
              </summary>
              <p>
                Choose the 3–4-week or 5+ weeks option based on the time since your last wax. If you
                are new to Viva La Beauty, select the new-client option or contact Vanessa for help.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Is the 15-minute booking for every service?
                <Icon name="plus" />
              </summary>
              <p>
                It applies to the standard women’s Brazilian options. Luxe services, combined
                treatments and add-ons have their own durations in GlossGenius.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Where do I book and see availability?
                <Icon name="plus" />
              </summary>
              <p>
                Use <a href="https://vivalabeautywax.glossgenius.com/services">GlossGenius</a> to
                choose your service, see available appointments and review any deposit before
                confirming.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="visit">
        <div className="wrap visit-layout">
          <div>
            <p className="eyebrow">By appointment</p>
            <h2>Your Sugar Land studio</h2>
            <p>
              Viva La Beauty Wax
              <br />
              Inside Image Salon Studios
              <br />
              15315 Southwest Fwy, Suite 192, Sugar Land, TX 77478
            </p>
            <p>
              <a href="tel:+18323161814">(832) 316-1814</a>
            </p>
          </div>
          <div className="visit-actions">
            <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
              Book through GlossGenius{' '}
              <span aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
            </a>
            <a className="text-link" href={DIRECTIONS_URL}>
              Get Directions <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </section>

      <nav aria-label="Related services" className="wrap related-services">
        <a href="/mens-brazilian-wax-sugar-land">
          Explore men’s Brazilian waxing <Icon name="arrow-right" />
        </a>
        <a href="/#memberships">
          Explore waxing memberships <Icon name="arrow-right" />
        </a>
        <a href="/#services">
          All featured services <Icon name="arrow-right" />
        </a>
      </nav>
    </main>
  );
}
