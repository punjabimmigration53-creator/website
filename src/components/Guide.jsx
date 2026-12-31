import Article from '@/components/Article';
import FaqBlock from '@/components/FaqBlock';

/* Long guide used on the visa and country pages. */
export default function Guide({ guide }) {
  if (!guide) return null;
  return (
    <>
      <section className="lp-section">
        <div className="container">
          <div className="art">
            <div className="lp-head"><p className="lp-eyebrow">Guide</p><h2>{guide.title}</h2></div>
            <Article sections={guide.sections} sources={guide.sources} as="h3" />
          </div>
        </div>
      </section>
      {guide.faqs && <FaqBlock faqs={guide.faqs} />}
      <div style={{ height: 'clamp(56px, 7vw, 88px)' }} />
    </>
  );
}
