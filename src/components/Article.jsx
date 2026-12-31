import Link from 'next/link';
import { SOURCES, CHECKED } from '@/data/guides';

/* turns [label](url) inside plain text into links */
function Text({ children }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : part;
  });
}

function Table({ head, rows }) {
  return (
    <div className="art-table" tabIndex={0} role="region" aria-label={`Table: ${head.join(', ')}`}>
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Shared body for blog posts and page guides. `as` is the section heading level. */
export default function Article({ sections, sources = [], as: H = 'h2' }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h}>
          <H className="art-h">{s.h}</H>
          {s.p?.map((t) => <p key={t}><Text>{t}</Text></p>)}
          {s.table && <Table {...s.table} />}
          {s.ul && <ul>{s.ul.map((t) => <li key={t}><Text>{t}</Text></li>)}</ul>}
          {s.after?.map((t) => <p key={t}><Text>{t}</Text></p>)}
        </section>
      ))}
      <aside className="art-src">
        {sources.length > 0 && (
          <p>
            <b>Official sources: </b>
            {sources.map((k, i) => (
              <span key={k}>{i > 0 && ' · '}<a href={SOURCES[k][1]} target="_blank" rel="noopener noreferrer">{SOURCES[k][0]}</a></span>
            ))}
          </p>
        )}
        <p>Last checked: {CHECKED}. This is general information, not legal advice. Visa rules and fees change, so confirm them before you apply.</p>
      </aside>
    </>
  );
}
