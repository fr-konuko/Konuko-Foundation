import { ProgramIcon } from '@/components/ProgramIcon'
import Link from 'next/link'
import CTA from '@/components/CTA'
import { CountUp } from '@/components/CountUp'
import type { CSSProperties } from 'react'
import styles from './home.module.css'
import { StoryCard, type StoryCardData } from '@/components/StoryCard'
import { impactStats as referenceStats } from '@/data/site'
import { getPrograms, programPath } from '@/lib/programs'
import { getSanityClient } from '@/sanity/lib/client'
import {
  IMPACT_STATISTICS_QUERY,
  IMPACT_STORIES_QUERY,
  SITE_SETTINGS_QUERY,
} from '@/sanity/lib/queries'

export const revalidate = 60

type ImpactStatistic = {
  _id: string
  value: string
  label: string
  description?: string
}

type SiteSettings = {
  heroTitle?: string
  heroText?: string
  heroImageUrl?: string
  impactTitle?: string
  impactText?: string
  ctaTitle?: string
  ctaText?: string
}

export default async function Home() {
  const client = getSanityClient()
  const [programs, statistics, sanityStories, settings] = await Promise.all([
    getPrograms(),
    client ? client.fetch<ImpactStatistic[]>(IMPACT_STATISTICS_QUERY, {}, { next: { revalidate: 60 } }) : [],
    client ? client.fetch<StoryCardData[]>(IMPACT_STORIES_QUERY, {}, { next: { revalidate: 60 } }) : [],
    client ? client.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 60 } }) : null,
  ])

  const heroTitle = settings?.heroTitle
  const heroText = settings?.heroText
  const heroImage = settings?.heroImageUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=85'
  const displayedStats = statistics.length
    ? statistics.map((stat) => [stat.value, stat.label, stat.description || 'Across our programs'] as const)
    : referenceStats
  return (
    <main className={styles.home}>
      <div className={styles.opening}>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-content">
            <span className="eyebrow">Small actions. Lasting change.</span>
            {heroTitle ? (
              <h1>{heroTitle}</h1>
            ) : (
              <h1>Every young person deserves a <em>brighter future.</em></h1>
            )}
            <p>{heroText || 'We equip young people and underserved communities with education, practical skills and opportunities to build stronger futures.'}</p>
            <div className="button-row">
              <Link className="btn btn-donate" href="/donate">Help create opportunity <span aria-hidden="true">↗</span></Link>
              <Link className="btn btn-outline" href="/programs">Explore our work <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src={heroImage} alt="Young people at the heart of our mission" fetchPriority="high" />
            <div className="hero-image-note"><span aria-hidden="true">↗</span><div><strong>Opportunity starts with us.</strong><span>Learn. Grow. Build a better tomorrow.</span></div></div>
          </div>
        </div>
      </section>
      <section className="stats-strip" aria-label="Our impact at a glance">
        <div className="container stats-strip-inner" style={{ '--stats-count': Math.min(displayedStats.length, 4) } as CSSProperties}>
          <div className="stats-intro"><span className="eyebrow">Together, we make</span><h2>A real difference.</h2></div>
          {displayedStats.slice(0, 4).map(([value, label]) => (
            <div className="strip-stat" key={label}><CountUp value={value} /><span>{label}</span></div>
          ))}
        </div>
      </section>
      </div>

      <section className="section" id="programs">
        <div className="container">
          <div className="section-heading-row">
            <div className="section-head">
              <span className="eyebrow">OUR PROGRAMS</span>
              <h2>Opportunity takes<br />many forms.</h2>
              <p>Practical support. New skills. The confidence to take the next step.</p>
            </div>
            <Link className="text-link" href="/programs">Explore all programs <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="grid programs-grid">
            {programs.map((program) => (
              <article className="card program-card" key={program.key}>
                <img src={program.image} alt="" />
                <div className="card-body">
                  <div className="program-heading">
                    <ProgramIcon title={program.title} />
                    <h3><Link href={programPath(program)}>{program.title}</Link></h3>
                  </div>
                  <p>{program.text}</p>
                  <Link className="text-link" href={programPath(program)} aria-label={`Explore ${program.title}`}>Discover more <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section impact-section" id="impact">
        <div className="container">
          <div className="section-heading-row">
          <div className="section-head light">
            <span className="eyebrow light">OUR IMPACT</span>
            <h2>{settings?.impactTitle || 'Measurable Change'}</h2>
            <p>{settings?.impactText || 'We measure our work by the difference it creates in learners, families and communities.'}</p>
          </div>
          <Link className="text-link light" href="/impact">See the difference <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="impact-grid">
            {displayedStats.slice(0, 4).map(([value, label, description]) => (
              <div key={label}>
                <strong>{value}</strong>
                <h3>{label}</h3>
                <span>{description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">REAL STORIES</span>
            <h2>Stories of Change</h2>
          </div>
          {sanityStories.length ? (
            <div className="grid three story-grid">
              {sanityStories.slice(0, 3).map((story) => <StoryCard key={story._id} story={story} />)}
            </div>
          ) : (
            <div className="empty-state"><span className="eyebrow">More stories to come</span><h3>Every opportunity has a story.</h3><p>We look forward to sharing the people and progress behind our programs.</p><Link className="text-link" href="/about">Meet the foundation <span aria-hidden="true">→</span></Link></div>
          )}
        </div>
      </section>

      <section className="section reach-section">
        <div className="container">
          <div className="reach-grid">
            <div className="reach-copy">
              <span className="eyebrow">COMMUNITY COMES FIRST</span>
              <h2>Lasting change<br />starts together.</h2>
              <p>Behind every program are people who care. We bring learners, volunteers and partners together to turn shared ambition into practical opportunity.</p>
              <Link className="btn btn-outline" href="/volunteer">Find your place <span aria-hidden="true">↗</span></Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1489493512598-d08130f49bea?auto=format&fit=crop&w=1200&q=80"
              alt="Community gathering"
            />
          </div>
        </div>
      </section>
      <CTA title={settings?.ctaTitle} text={settings?.ctaText} />
    </main>
  )
}
