import type { Metadata } from 'next';
import Icon from '@/components/site/Icon';
import { buildPageJsonLd, SITE_URL } from '@/lib/schema';

const PAGE_TITLE = 'Meet Vanessa Avellaneda | Sugar Land Waxing Specialist';
const PAGE_DESCRIPTION =
  'Meet Vanessa Avellaneda, a Sugar Land waxing specialist with 12+ years of experience. Explore 15 minute women’s Brazilians, body waxing, hard wax and soft wax.';
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Viva+La+Beauty,+15315+Southwest+Fwy,+Sugar+Land,+TX+77478&destination_place_id=ChIJK6tHHNTnQIYRcJ8W5BN6-jg';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/about/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/about/`,
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function AboutPage() {
  const jsonLd = buildPageJsonLd({
    path: '/about/',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  });

  return (
    <main id="main" className="vanessa-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="vanessa-hero" aria-labelledby="vanessa-heading">
        <div className="wrap vanessa-layout">
          <div className="vanessa-copy">
            <p className="eyebrow">
              <span></span> Founder &amp; Licensed Esthetician
            </p>
            <h1 id="vanessa-heading">
              Meet <em>Vanessa.</em>
            </h1>
            <p>
              I’m Vanessa Avellaneda, the founder and licensed esthetician behind Viva La Beauty Wax
              in Sugar Land, Texas. I opened my private waxing studio to give women and men a place
              where professional hair removal comes with personal attention.
            </p>
            <p>
              With more than 12 years of experience, I’ve refined a speed waxing technique that
              focuses on thorough results and your comfort. My specialty is{' '}
              <a href="/brazilian-wax-sugar-land">women’s Brazilian waxing</a>, with standard
              appointments booked for 15 minutes. I also offer{' '}
              <a href="/mens-brazilian-wax-sugar-land">men’s Brazilian waxing</a>, bikini waxing,
              full body waxing and brow shaping.
            </p>
            <p>
              Whether it’s your first Brazilian or part of your regular routine, I want you to feel
              comfortable asking questions. We’ll talk about what to expect before getting started,
              so you can feel more at ease throughout your visit.
            </p>
            <div className="hero-actions">
              <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
                Book with Vanessa <Icon name="arrow-up-right" />
              </a>
              <a className="text-link" href="/#services">
                Explore Services <Icon name="arrow-right" />
              </a>
            </div>
          </div>
          <figure className="vanessa-photo">
            <img
              alt="Vanessa Avellaneda, founder and licensed esthetician at Viva La Beauty Wax"
              decoding="async"
              fetchPriority="high"
              height="1012"
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 48vw, 600px"
              src="/assets/vanessa-studio-portrait-800.webp"
              srcSet="/assets/vanessa-studio-portrait-480.webp 480w, /assets/vanessa-studio-portrait-800.webp 800w"
              width="800"
            />
            <figcaption>
              Vanessa Avellaneda <span>Owner, Viva La Beauty Wax</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="about section-pad" aria-labelledby="vanessa-studio-heading">
        <div className="wrap about-layout">
          <figure className="about-photo">
            <img
              alt="The private Viva La Beauty Wax treatment room in Sugar Land"
              decoding="async"
              height="1280"
              loading="lazy"
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 48vw, 600px"
              src="/assets/studio-960.webp"
              srcSet="/assets/studio-480.webp 480w, /assets/studio-800.webp 800w, /assets/studio-960.webp 960w"
              width="960"
            />
            <figcaption>
              <Icon name="pin" /> Sugar Land, Texas <span>Suite 192</span>
            </figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">
              <span></span> The Studio
            </p>
            <h2 id="vanessa-studio-heading">
              Personal care.
              <br />
              <em>Experienced hands.</em>
            </h2>
            <p>
              I use both hard wax and soft wax at Viva La Beauty. If you have a wax preference, skin
              sensitivities or questions about your service, tell me before your appointment so we
              can discuss your concerns.
            </p>
            <p>
              From Brazilian and bikini waxing to legs, underarms and brows, my focus is a careful,
              efficient experience. I’ll walk you through your service and explain aftercare so you
              know how to look after your skin once you leave the studio.
            </p>
            <p>
              You’ll find me inside Image Salon Studios in Sugar Land, in Suite 192. Each visit is
              by appointment, giving us a private space for your waxing service. You can explore the
              service menu, check current prices and choose your next appointment through
              GlossGenius.
            </p>
            <a className="text-link" href="/#testimonials">
              Read Client Reviews <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </section>

      <section className="visit" aria-labelledby="visit-vanessa-heading">
        <div className="wrap visit-layout">
          <div>
            <p className="eyebrow">
              <span></span> By Appointment
            </p>
            <h2 id="visit-vanessa-heading">Visit the Sugar Land studio</h2>
            <p>15315 Southwest Fwy, Suite 192, Sugar Land, TX 77478</p>
            <p>Inside Image Salon Studios · By appointment only</p>
            <p>
              <a href="tel:+18323161814">(832) 316-1814</a>
            </p>
          </div>
          <div className="visit-actions">
            <a className="button" href="https://vivalabeautywax.glossgenius.com/services">
              Book an Appointment <Icon name="arrow-up-right" />
            </a>
            <a className="text-link" href={DIRECTIONS_URL}>
              Get Directions <Icon name="arrow-up-right" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
