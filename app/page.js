import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "../components/contact-buttons";
import { EventLink } from "../components/event-link";
import {
  ArrowUpRightIcon,
  CompassIcon,
  FrameIcon,
  InstagramIcon,
  LayersIcon,
  LinkedInIcon,
  MailIcon,
  SparkIcon,
} from "../components/icons";
import { SectionHeading } from "../components/section-heading";
import { caseStudies, launchCopy, metrics, services, socialLinks, steps, studioFacts } from "../lib/site-content";

const iconMap = {
  compass: CompassIcon,
  frame: FrameIcon,
  instagram: InstagramIcon,
  layers: LayersIcon,
  linkedin: LinkedInIcon,
  mail: MailIcon,
  spark: SparkIcon,
};

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="site-header">
        <Link href="/" className="brand-mark">
          Jihoon Yoon Studio
        </Link>
        <nav className="site-nav">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy-column">
          <div className="eyebrow">Boutique digital direction for small brands</div>
          <h1>
            Brand websites that look premium,
            <span> read clearly, and convert trust into inquiries.</span>
          </h1>
          <p className="hero-copy">
            Jihoon Yoon Studio plans and builds studio-style portfolio websites for founders,
            personal brands, and small teams that have outgrown templates, scattered links, and
            generic messaging.
          </p>
          <div className="hero-actions">
            <EventLink
              href="#work"
              className="button button-primary"
              eventName="hero_cta_click"
              eventLabel="View selected work"
            >
              View selected work
              <ArrowUpRightIcon className="button-icon" />
            </EventLink>
            <EventLink
              href="#contact"
              className="button button-secondary"
              eventName="hero_cta_click"
              eventLabel="Start a project"
            >
              Start a project
              <ArrowUpRightIcon className="button-icon" />
            </EventLink>
          </div>
          <div className="hero-proof">
            {metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual-card">
          <div className="hero-visual-main">
            <Image
              src="/images/studio-collage.svg"
              alt="Editorial collage showing a premium studio-style website concept"
              width={920}
              height={760}
              priority
              sizes="(max-width: 960px) 100vw, 42vw"
              className="hero-image"
            />
          </div>
          <div className="hero-floating-card hero-floating-card-top">
            <p>Editorial grid</p>
            <strong>Sharper structure</strong>
          </div>
          <div className="hero-floating-card hero-floating-card-bottom">
            <div className="hero-detail-thumb">
              <Image
                src="/images/studio-detail.svg"
                alt="Detail board for the studio visual system"
                width={560}
                height={420}
                sizes="220px"
                className="detail-image"
              />
            </div>
            <div>
              <p>Visual rhythm</p>
              <strong>Built for first impression</strong>
            </div>
          </div>
          <div className="hero-visual-note">
            <span>Studio-mode</span>
            <strong>Not a profile page. A branded destination.</strong>
          </div>
        </div>
      </section>

      <section className="section-grid" id="work">
        <SectionHeading
          eyebrow="Selected work"
          title="A small set of projects, designed to show sharp positioning and commercial clarity."
          body="The first version favors a few strong stories over a long archive. Each case explains the tension, the shift, and the decisions behind the final brand presence."
        />
        <div className="case-grid">
          {caseStudies.map((study) => (
            <article key={study.slug} className="case-card">
              <div className="case-surface" style={{ background: study.accent }}>
                <div className="case-image-wrap">
                  <Image
                    src={study.image}
                    alt={`${study.client} case study preview`}
                    fill
                    sizes="(max-width: 960px) 100vw, 40vw"
                  />
                </div>
                <span>{study.label}</span>
                <strong>{study.shortMetric}</strong>
              </div>
              <div className="case-body">
                <p className="case-kicker">{study.client}</p>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <EventLink
                  href={`/work/${study.slug}`}
                  className="case-link"
                  eventName="case_click"
                  eventLabel={study.slug}
                >
                  Read case study
                  <ArrowUpRightIcon className="link-icon" />
                </EventLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid">
        <SectionHeading
          eyebrow="What we do"
          title="A studio structure that turns vague ambition into a site people understand and remember."
          body="The offer is intentionally narrow: messaging, structure, interface direction, and a final website that feels considered from first impression to contact click."
        />
        <div className="service-grid" id="services">
          {services.map((service) => (
            <article key={service.title} className="detail-card">
              <div className="icon-chip">
                {(() => {
                  const Icon = iconMap[service.icon];
                  return Icon ? <Icon className="section-icon" /> : null;
                })()}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid split-section">
        <SectionHeading
          eyebrow="Process"
          title="Small team energy. Senior-level decisions. A process built to keep the work moving."
          body="The operating model is lean on ceremony and clear on decisions. Each step is designed to remove ambiguity fast, so the site can launch without bloating the scope."
        />
        <div className="process-list">
          {steps.map((step) => (
            <article key={step.step} className="process-card">
              <div className="process-number">{step.step}</div>
              <div className="process-icon">
                {(() => {
                  const Icon = iconMap[step.icon];
                  return Icon ? <Icon className="section-icon" /> : null;
                })()}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid about-grid" id="about">
        <SectionHeading
          eyebrow="About the studio"
          title="Built and directed by Jihoon Yoon, positioned as a boutique studio rather than a generic freelance profile."
          body="The point is not to look bigger than reality. It is to create the right level of focus, polish, and confidence for brands that need a website with more point of view."
        />
        <div className="detail-card narrative-card">
          <div className="about-visual-grid">
            <div className="about-visual-large">
              <Image
                src="/images/studio-collage.svg"
                alt="Studio collage for the about section"
                width={920}
                height={760}
                sizes="(max-width: 960px) 100vw, 32vw"
                className="hero-image"
              />
            </div>
            <div className="about-visual-small">
              <Image
                src="/images/studio-detail.svg"
                alt="Studio detail card"
                width={560}
                height={420}
                sizes="220px"
                className="detail-image"
              />
            </div>
          </div>
          <p>
            I work like a compact studio: one decision-maker at the center, a clear visual system,
            strong copy direction, and specialist collaboration when a project needs extra depth.
          </p>
          <p>
            That makes the process faster than an agency, but far more considered than stitching
            together a template, a profile page, and a contact form.
          </p>
          <div className="fact-grid">
            {studioFacts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="launch-strip">
        <div>
          <p className="launch-kicker">Launch package</p>
          <h2>{launchCopy.headline}</h2>
          <p>{launchCopy.body}</p>
        </div>
        <ContactButtons />
      </section>

      <footer className="site-footer" id="contact">
        <div>
          <p className="footer-kicker">Project inquiries</p>
          <h2>Ready for a sharper brand presence?</h2>
          <p>
            Send a short brief, a rough idea, or your current site. I will reply with the most
            practical next step.
          </p>
        </div>
        <div className="footer-actions">
          <ContactButtons />
          <div className="social-list">
            {socialLinks.map((link) => (
              <EventLink
                key={link.label}
                href={link.href}
                className="social-link"
                eventName="contact_method_click"
                eventLabel={link.label}
              >
                {(() => {
                  const Icon = iconMap[link.icon];
                  return Icon ? <Icon className="social-icon" /> : null;
                })()}
                {link.label}
              </EventLink>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
