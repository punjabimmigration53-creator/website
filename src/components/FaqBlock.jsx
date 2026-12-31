import JsonLd from '@/components/JsonLd';
import FaqItem from '@/components/FaqItem';
import { faqLd } from '@/lib/site';

export default function FaqBlock({ faqs }) {
  return (
    <section className="lp-section lp-muted">
      <JsonLd data={faqLd(faqs)} />
      <div className="container lp-faq-grid">
        <div className="lp-head lp-head-left" data-reveal>
          <p className="lp-eyebrow">Have questions?</p>
          <h2>Common <em>questions.</em></h2>
          <p className="lp-body">Still unsure? Call us — we&apos;re happy to talk it through.</p>
          <a href="tel:+919507795077" className="btn btn-outline"><i className="fa-solid fa-phone"></i> 95077 95077</a>
        </div>
        <div className="pg-faqs lp-faqs" data-reveal>
          {faqs.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  );
}
