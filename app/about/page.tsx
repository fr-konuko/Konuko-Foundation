import CTA from '@/components/CTA'
import Link from 'next/link'
import { ValueIcon } from '@/components/ValueIcon'
import { PageHero } from '@/components/PageHero'
import { FounderPortrait } from '@/components/FounderPortrait'
import { getSanityClient } from '@/sanity/lib/client'
import { FOUNDERS_QUERY, SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'

export const metadata = {
  title: 'About Us',
  description: 'Learn about Konuko Foundation — a family-led NGO expanding access to education and technology.',
}

export const revalidate = 60

type Founder = {
  _id: string
  name: string
  role?: string
  bio?: string
  message?: string
  photoUrl?: string
}

type SiteSettings = {
  aboutStoryImageUrl?: string
  aboutStoryImageAlt?: string
  mission?: string
  ctaTitle?: string
  ctaText?: string
} | null

const timeline = [
  {
    year: '2021',
    title: 'Konuko Foundation begins',
    description: 'Started with a commitment to expand opportunity through community-centered initiatives.',
  },
  {
    year: '2023',
    title: 'Programs expand',
    description: 'Education and skills support reach more learners and communities.',
  },
  {
    year: '2026',
    title: 'New phase of growth',
    description: 'Strengthening partnerships, digital systems and measurable impact.',
  },
]

export default async function AboutPage() {
  const client = getSanityClient()
  const [founders, settings] = client
    ? await Promise.all([
        client.fetch<Founder[]>(FOUNDERS_QUERY, {}, { next: { revalidate: 60 } }),
        client.fetch<SiteSettings>(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 60 } }),
      ])
    : [[], null]

  return (
    <main className="about-page">
      <PageHero
        dark={false}
        eyebrow="WHO WE ARE"
        title="Our Story"
        intro="Konuko Foundation exists to create practical opportunities for young people and communities through education, skills and support."
      />

      <section className="section pt0 about-image-section">
        <div className="container">
          <img
            className="wide-image"
            src={settings?.aboutStoryImageUrl || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=80'}
            alt={settings?.aboutStoryImageUrl ? settings.aboutStoryImageAlt?.trim() || 'Konuko Foundation community' : 'Children smiling'}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">● OUR MISSION</span>
          <h2>Values &amp; Vision</h2>
          <div className="grid four values-grid">
            <div className="soft-card">
              <div className="program-heading"><ValueIcon name="mission" /><h3>Our Mission</h3></div>
              <p>{settings?.mission || 'Equip learners and communities with practical opportunities to build better futures.'}</p>
            </div>
            <div className="soft-card">
              <div className="program-heading"><ValueIcon name="vision" /><h3>Our Vision</h3></div>
              <p>A future where every young person has the opportunity to learn, grow and participate.</p>
            </div>
            <div className="soft-card">
              <div className="program-heading"><ValueIcon name="community" /><h3>Community First</h3></div>
              <p>We work with communities and partners to create solutions that last.</p>
            </div>
            <div className="soft-card">
              <div className="program-heading"><ValueIcon name="accountability" /><h3>Accountability</h3></div>
              <p>We measure, learn and communicate openly about the impact of our work.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section founders-section" id="founders" aria-labelledby="founders-heading">
        <div className="container">
          <div className="founders-intro">
            <span className="eyebrow">THE PEOPLE BEHIND THE PURPOSE</span>
            <h2 id="founders-heading">Meet Our Founders</h2>
            <p>Our founders share a commitment to creating opportunity through education, technology and community support. Get to know the people helping bring that purpose to life.</p>
          </div>
          {founders.length > 0 ? (
            <div className="founders-grid">
              {founders.map((founder) => (
                <article className="founder-card" key={founder._id}>
                  <FounderPortrait name={founder.name} photoUrl={founder.photoUrl} sizes="(max-width: 600px) 80px, 96px" />
                  <div className="founder-card-content">
                    <h3>{founder.name}</h3>
                    <p className="founder-role">{founder.role || 'Founder'}</p>
                    {founder.bio?.trim() && !/^[-–—_.\s]+$/.test(founder.bio) && <p className="founder-card-bio">{founder.bio}</p>}
                    <Link className="founder-profile-link" href={`/team/${encodeURIComponent(founder._id)}`} aria-label={`View ${founder.name}'s profile`}>
                      <span>View profile</span><span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h3>Our people, our purpose.</h3><p>Meet our founders here as their profiles are shared.</p></div>
          )}
        </div>
      </section>

      <section className="section timeline-section">
        <div className="container">
          <span className="eyebrow">● OUR JOURNEY</span>
          <h2>Timeline</h2>
          <div className="timeline">
            {timeline.map((milestone) => (
              <div key={milestone.year}>
                <b>{milestone.year}</b>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA title={settings?.ctaTitle} text={settings?.ctaText} />
    </main>
  )
}
