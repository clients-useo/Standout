import type { Metadata } from 'next'
import { PageShell, PageHero } from '@/components/PageShell'
import { SERVICES } from '@/lib/content'
import { SERVICE_PAGES } from '@/lib/service-pages'

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Standout' },
  robots: { index: false, follow: true },
}

/** 404: says so plainly and sends the visitor (and crawlers) back into the site. */
export default function NotFound() {
  return (
    <PageShell>
      <PageHero title="This page isn’t on the floor plan." line="The link may be old or mistyped. Here’s where to go instead." />
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.025em]">Main pages</h2>
            <ul className="flex flex-col gap-2 text-[17px]">
              {[['/', 'Home'], ['/packages', 'Packages'], ['/case-studies', 'Case studies'], ['/insights', 'Insights'], ['/about', 'About'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}><a href={href} className="text-mist/85 underline decoration-mist/25 underline-offset-4 hover:text-signal">{label}</a></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.025em]">Exhibition services</h2>
            <ul className="flex flex-col gap-2 text-[17px]">
              {SERVICE_PAGES.map((p, i) => (
                <li key={p.slug}><a href={`/services/${p.slug}`} className="text-mist/85 underline decoration-mist/25 underline-offset-4 hover:text-signal">{SERVICES[i].name}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
