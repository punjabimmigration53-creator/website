import PageHero from '@/components/PageHero';
import FinalCta from '@/components/FinalCta';
import BlogCard from '@/components/BlogCard';
import { POSTS } from '@/data/blog';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Visa Blog — Guides for Students from Punjab',
  description: 'Clear guides on UK, Canada and Australia study visas: costs, rule changes, IELTS and refusals, from Punjab Immigration in Amritsar.',
  path: '/blog',
});

export default function Blog() {
  return (
    <main className="lp">
      <PageHero
        eyebrow="Blog"
        title="Visa rules, explained"
        accent="simply."
        desc="Straight answers to the questions students and families in Punjab ask us most."
        crumbs={[{ label: 'Blog', href: '/blog' }]}
      />
      <section className="lp-section">
        <div className="container">
          <div className="pg-grid c3 blog-grid">
            {POSTS.map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
