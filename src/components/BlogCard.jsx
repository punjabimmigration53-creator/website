import Link from 'next/link';
import { formatDate } from '@/data/blog';

export default function BlogCard({ post, as: H = 'h2' }) {
  return (
    <Link href={`/blog/${post.slug}`} className="blog-card">
      <img src={post.img} alt="" loading="lazy" />
      <div>
        <span className="art-meta">{post.category} · {formatDate(post.date)}</span>
        <H>{post.title}</H>
        <p>{post.description}</p>
      </div>
    </Link>
  );
}
