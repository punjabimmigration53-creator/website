import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import FinalCta from '@/components/FinalCta';
import Article from '@/components/Article';
import FaqBlock from '@/components/FaqBlock';
import BlogCard from '@/components/BlogCard';
import JsonLd from '@/components/JsonLd';
import { POSTS, getPost, formatDate } from '@/data/blog';
import { pageMeta, SITE_URL, SITE_NAME } from '@/lib/site';

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}`, image: post.img });
}

export default async function BlogPost({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const org = { '@type': 'Organization', name: SITE_NAME, url: SITE_URL };
  const more = [...POSTS.filter((p) => p.slug !== post.slug)]
    .sort((a, b) => (b.category === post.category) - (a.category === post.category))
    .slice(0, 3);

  return (
    <main className="lp">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          image: `${SITE_URL}${post.img}`,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          author: org,
          publisher: { ...org, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png` } },
        }}
      />
      <PageHero
        eyebrow={`${post.category} · ${formatDate(post.date)}`}
        title={post.title}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title, href: `/blog/${post.slug}` }]}
      />
      <article className="lp-section">
        <div className="container">
          <div className="art">
            <p className="art-intro">{post.intro}</p>
            <Article sections={post.sections} sources={post.sources} />
          </div>
        </div>
      </article>
      <FaqBlock faqs={post.faqs} />
      <section className="lp-section">
        <div className="container">
          <div className="lp-head"><p className="lp-eyebrow">Keep reading</p><h2>More <em>guides.</em></h2></div>
          <div className="pg-grid c3 blog-grid">
            {more.map((p) => <BlogCard key={p.slug} post={p} as="h3" />)}
          </div>
        </div>
      </section>
      <FinalCta />
    </main>
  );
}
