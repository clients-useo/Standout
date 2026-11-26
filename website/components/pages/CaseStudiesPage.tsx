'use client'

import { useState } from 'react'
import { CASES } from '@/lib/case-studies'
import { PageShell, PageHero } from '@/components/PageShell'
import { CtaPanel } from '@/components/CtaPanel'
import { Film } from '@/components/sections/CaseStudy'
import { SERVICES } from '@/lib/content'
import { SERVICE_PAGES } from '@/lib/service-pages'
import { serviceHref } from '@/lib/routes'

/** Case studies: the films, each with the client, show, one line and one figure. */
export function CaseStudiesPage() {
  const [playing, setPlaying] = useState<number | null>(null)

  return (
    <PageShell>
      <PageHero crumbs={[{ label: 'Case Studies' }]} title="Shows we made count." line="Real shows, real stands, real results. Watch how we helped brands get noticed, start conversations and leave with leads." />

      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <h2 className="mx-auto mb-8 w-full max-w-[1440px] font-display text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1] tracking-[-0.03em]">Event films and exhibition work</h2>
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-2 md:gap-8">
          {CASES.map((c, i) => (
            <Film key={c.client + c.show} c={c} i={i} playingIndex={playing} onPlay={setPlaying} />
          ))}
        </div>
      </section>

      <section className="px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 border-t border-mist/12 pt-16 md:grid-cols-12 md:gap-16">
          <div className="flex flex-col gap-4 md:col-span-6">
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1] tracking-[-0.03em]">Where we work</h2>
            <p className="text-[17px] leading-relaxed text-mist/80">
              We work with exhibitors and event brands across the UAE: trade shows at Dubai World Trade Centre and ADNEC, launches and evenings at venues such as Atlantis, and sporting events from Yas to the DP World Tour. Each project here started with the same brief: be noticed, start the right conversations and leave with something the business can use.
            </p>
            <p className="text-[17px] leading-relaxed text-mist/80">
              The films show the coverage. Behind most of them sits more of the job: the stand graphics, the pre-show campaign, the hosts on the floor, the lead capture and the follow-up after the show closes.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:col-span-6">
            <h2 className="font-display text-[clamp(1.4rem,2vw,1.8rem)] font-extrabold tracking-[-0.02em]">The services behind the work</h2>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {SERVICE_PAGES.map((p, i) => (
                <li key={p.slug}><a href={serviceHref(p.slug)} className="text-[16px] text-mist/85 underline decoration-mist/25 underline-offset-4 hover:text-signal">{SERVICES[i].name}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto w-full max-w-[1440px]">
          <CtaPanel label="Your show next" title="Plan a show like these." line="Tell us the show and the date, and we’ll come back with a plan and a quote." />
        </div>
      </section>
    </PageShell>
  )
}
