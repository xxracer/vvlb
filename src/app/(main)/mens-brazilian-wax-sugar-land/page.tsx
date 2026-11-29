import type { Metadata } from 'next';
import Icon from '@/components/site/Icon';
import { buildPageJsonLd, SITE_URL } from '@/lib/schema';

const PAGE_TITLE = 'Men’s Brazilian Wax in Sugar Land, TX | Viva La Beauty Wax';
const PAGE_DESCRIPTION =
  'Explore men’s Brazilian waxing at Viva La Beauty’s private Sugar Land studio. View prices, 20-minute appointments and visit details, then book on GlossGenius.';
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Viva+La+Beauty,+15315+Southwest+Fwy,+Sugar+Land,+TX+77478&destination_place_id=ChIJK6tHHNTnQIYRcJ8W5BN6-jg';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/mens-brazilian-wax-sugar-land/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/mens-brazilian-wax-sugar-land/`,
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function MensBrazilianPage() {
  const jsonLd = buildPageJsonLd({
    path: '/mens-brazilian-wax-sugar-land/',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    extraGraph: [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/mens-brazilian-wax-sugar-land/#service`,
        name: 'Men’s Brazilian Waxing',
        serviceType: 'Brazilian waxing',
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: { '@type': 'City', name: 'Sugar Land' },
        url: `${SITE_URL}/mens-brazilian-wax-sugar-land/`,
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
            <span>Men’s Brazilian</span>
          </nav>
          <div className="service-hero-grid">
            <div>
              <p className="eyebrow">Private, professional grooming</p>
              <h1>
                Men’s Brazilian Wax
                <br />
                <em>in Sugar Land</em>
              </h1>
              <p className="service-intro">
                A private appointment for men’s intimate grooming, with clear service choices and
                time to ask questions before your wax.
              </p>
              <div className="hero-actions">
                <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
                  Book Men’s Brazilian{' '}
                  <span aria-hidden="true">
                    <Icon name="arrow-up-right" />
                  </span>
                </a>
                <a className="text-link" href="#pricing">
                  View prices
                </a>
              </div>
              <p className="service-location">20-minute standard appointments · Suite 192</p>
            </div>
            <div className="service-hero-photo">
              <figure className="service-photo mens-coverage">
                <img
                  alt="AI-generated photo of an adult man in black swim shorts with a front coverage guide"
                  decoding="async"
                  fetchPriority="high"
                  height="1086"
                  src="/assets/mens-black-swimwear-v7.webp"
                  width="1448"
                />
                <svg aria-hidden="true" className="coverage-outline" viewBox="0 0 1448 1086">
                  <path d="M 616 497 Q 709 518 798 497 L 799 546 Q 752 565 724 617 Q 709 632 696 617 Q 665 565 613 546 Z" />
                </svg>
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
              The new-client and 3–4-week Brazilian options cover the pubic area, scrotum, underside
              and butt strip. This is an intimate waxing service in a professional, one-on-one
              studio setting.
            </p>
            <p>
              For the 5+ weeks option, confirm butt-strip coverage with Vanessa before booking.
              Bikini Full and Bikini Line are separate choices in the menu.
            </p>
            <a className="text-link" href="https://vivalabeautywax.glossgenius.com/contact">
              Ask Vanessa about your service <Icon name="arrow-right" />
            </a>
          </div>
          <div className="price-panel" id="pricing">
            <h2>Prices &amp; timing</h2>
            <table>
              <caption>Standard men’s Brazilian</caption>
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
                  <td>$90</td>
                  <td>20 min</td>
                </tr>
                <tr>
                  <th scope="row">3–4 weeks</th>
                  <td>$80</td>
                  <td>20 min</td>
                </tr>
                <tr>
                  <th scope="row">5+ weeks regrowth</th>
                  <td>$85</td>
                  <td>20 min</td>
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
            <h2>Grooming, on your terms.</h2>
          </div>
          <div>
            <p>
              New to a men’s Brazilian? Start by choosing the new-client option. Let Vanessa know
              what you want removed and any concerns you have about your skin or comfort. Ask her to
              explain positioning and the next step before beginning.
            </p>
            <p>
              Your appointment is private and by appointment only. You can ask questions, request a
              pause and discuss your preferences. Choose add-ons separately so the booking reflects
              the time and services you need.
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
          <h2>Men’s Brazilian FAQs</h2>
          <div className="faq-list">
            <details className="faq-item">
              <summary>
                Does the men’s Brazilian include the butt strip?
                <Icon name="plus" />
              </summary>
              <p>
                The new-client and 3–4-week options list the butt strip as included. Ask Vanessa to
                confirm coverage for the 5+ weeks option before you book.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Is the appointment private?
                <Icon name="plus" />
              </summary>
              <p>
                Yes. Vanessa provides one-on-one waxing in her private studio inside Image Salon
                Studios. Visits are by appointment only.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Can I add other grooming services?
                <Icon name="plus" />
              </summary>
              <p>
                Chest, back, legs and other areas are listed in the{' '}
                <a href="https://vivalabeautywax.glossgenius.com/services">GlossGenius menu</a>.
                Select each service you want when booking.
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
        <a href="/brazilian-wax-sugar-land">
          Explore women’s Brazilian waxing <Icon name="arrow-right" />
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
