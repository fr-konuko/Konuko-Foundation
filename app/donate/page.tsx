import { DonationForm } from '@/components/DonationForm'
import { ValueIcon } from '@/components/ValueIcon'
import { ProgramIcon } from '@/components/ProgramIcon'
import Link from 'next/link'
import { getSanityClient } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

type SiteSettings = {
  donationNote?: string
} | null

export default async function DonatePage() {
  const client = getSanityClient()
  const settings: SiteSettings = client
    ? await client.fetch(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 60 } })
    : null

  return (
    <>
      <section className="donate-hero">
        <div className="container narrow">
          <span className="eyebrow light">● MAKE A DIFFERENCE</span>
          <h1>Support a Learner. Strengthen a Community.</h1>
          <p>Your support helps fund education, skills development and practical community programs.</p>
        </div>
      </section>
      <section className="section">
        <div className="container donate-grid">
          <DonationForm donationNote={settings?.donationNote} />
          <div>
            <h2>Your Impact</h2>
            <div className="impact-card"><div className="program-heading"><ProgramIcon title="Education Access" /><h3>KSh 500 — Learning Materials</h3></div><p>Helps provide basic learning resources and stationery.</p></div>
            <div className="impact-card"><div className="program-heading"><ProgramIcon title="Learning Support" /><h3>KSh 2,500 — Learning Support</h3></div><p>Supports mentoring, tutoring or participation in a learning activity.</p></div>
            <div className="impact-card"><div className="program-heading"><ProgramIcon title="Digital Literacy" /><h3>KSh 5,000 — Digital Skills</h3></div><p>Supports practical digital learning and access to training resources.</p></div>
            <Link className="text-link" href="/publications">Explore our reports <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="section trust">
        <div className="container">
          <span className="eyebrow">● WHY TRUST US</span>
          <h2>Built on Accountability</h2>
          <div className="grid three">
            <div className="soft-card"><ValueIcon name="community" /><h3>Community First</h3><p>Our work begins with learners, families and the communities around them.</p></div>
            <div className="soft-card"><ValueIcon name="accountability" /><h3>Transparent Reporting</h3><p>Explore our published reports and program updates.</p></div>
            <div className="soft-card"><ValueIcon name="mission" /><h3>Impact Focused</h3><p>Programs are designed around practical, measurable community outcomes.</p></div>
          </div>
        </div>
      </section>
    </>
  )
}
