import Link from "next/link";
import { notFound } from "next/navigation";
import { EventLink } from "../../../components/event-link";
import { caseStudies } from "../../../lib/site-content";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }) {
  const study = caseStudies.find((entry) => entry.slug === params.slug);

  if (!study) {
    return {};
  }

  return {
    title: study.title,
    description: study.summary,
  };
}

export default function CaseStudyPage({ params }) {
  const study = caseStudies.find((entry) => entry.slug === params.slug);

  if (!study) {
    notFound();
  }

  return (
    <main className="case-page-shell">
      <header className="case-page-header">
        <Link href="/" className="brand-mark">
          Jihoon Yoon Studio
        </Link>
        <EventLink
          href="/#contact"
          className="button button-secondary"
          eventName="contact_cta_click"
          eventLabel={`case:${study.slug}`}
        >
          Start a project
        </EventLink>
      </header>

      <section className="case-hero">
        <p className="case-kicker">{study.client}</p>
        <h1>{study.title}</h1>
        <p>{study.summary}</p>
        <div className="case-meta">
          <div>
            <span>Sector</span>
            <strong>{study.label}</strong>
          </div>
          <div>
            <span>Focus</span>
            <strong>{study.focus}</strong>
          </div>
          <div>
            <span>Result</span>
            <strong>{study.shortMetric}</strong>
          </div>
        </div>
      </section>

      <section className="case-content">
        <article className="detail-card">
          <h2>The tension</h2>
          <p>{study.challenge}</p>
        </article>
        <article className="detail-card">
          <h2>What changed</h2>
          <p>{study.approach}</p>
        </article>
        <article className="detail-card">
          <h2>Launch outcome</h2>
          <p>{study.outcome}</p>
        </article>
      </section>

      <section className="detail-card case-notes">
        <h2>Scope</h2>
        <ul>
          {study.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <footer className="case-page-footer">
        <Link href="/" className="text-link">
          Back to home
        </Link>
        <EventLink
          href="/#contact"
          className="button button-primary"
          eventName="contact_cta_click"
          eventLabel={`case-footer:${study.slug}`}
        >
          Discuss a project
        </EventLink>
      </footer>
    </main>
  );
}
