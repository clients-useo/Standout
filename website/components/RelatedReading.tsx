import { ARTICLES, formatDate } from '@/lib/insights'
import { ARTICLE_SERVICE } from '@/lib/seo'
import { articleHref } from '@/lib/routes'

/** Articles that explain this service: internal links from the service page into Insights. */
export function RelatedReading({ index }: { index: number }) {
  const list = ARTICLES.filter((a) => ARTICLE_SERVICE[a.slug] === index)
  if (!list.length) return null
  return (
    <section className="px-5 pb-20 md:px-10 md:pb-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 border-t border-mist/12 pt-12">
        <h2 className="font-mono text-[12px] uppercase text-steel">Related reading</h2>
        <ul className="flex flex-col gap-4">
          {list.map((a) => (
            <li key={a.slug}>
              <a href={articleHref(a.slug)} className="group flex flex-col gap-1">
                <span className="font-display text-[clamp(1.3rem,2vw,1.8rem)] font-bold leading-tight tracking-[-0.02em] group-hover:text-signal">{a.title}</span>
                <span className="text-[15px] text-steel">{a.dek} <span className="whitespace-nowrap font-mono text-[11px] uppercase">· {formatDate(a.date)}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
