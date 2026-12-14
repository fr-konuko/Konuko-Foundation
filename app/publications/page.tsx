import { SiteIcon } from '@/components/SiteIcon'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { getSanityClient } from '@/sanity/lib/client'
import { REPORTS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

export const metadata = { title: 'Publications' }

type Report = {
  _id: string
  title: string
  year: number
  summary?: string
  fileUrl?: string
}

export default async function PublicationsPage() {
  const client = getSanityClient()
  const reports: Report[] = client
    ? await client.fetch(REPORTS_QUERY, {}, { next: { revalidate: 60 } })
    : []

  return (
    <>
      <PageHero
        dark={false}
        eyebrow="REPORTS & DOCUMENTS"
        title="Publications"
        intro="We believe in clear, responsible reporting. Every contribution should be traceable to real work and measurable impact."
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">● DOCUMENTS</span>
          <h2>Our work, openly shared.</h2>
          <p>Explore our published reports and updates.</p>
          <div className="report-list">
            {reports.length > 0 ? reports.map((report) => (
              <article className="report-row" key={report._id}>
                <div>
                  <SiteIcon name="file" className="doc-icon" />
                  <div>
                    <h3>{report.title}</h3>
                    <p>{report.summary || `PDF · ${report.year}`}</p>
                  </div>
                </div>
                {report.fileUrl ? (
                  <a className="btn btn-outline" href={report.fileUrl} target="_blank" rel="noreferrer">
                    <span aria-hidden="true">↓</span> Download
                  </a>
                ) : <span className="muted">Coming soon</span>}
              </article>
            )) : (
              <div className="empty-state"><span className="eyebrow">Reports & updates</span><h3>Good work deserves a clear account.</h3><p>Reports will be available here as they are published. For information about our work, please get in touch.</p><Link className="text-link" href="/contact">Contact our team <span aria-hidden="true">↗</span></Link></div>
            )}
          </div>
        </div>
      </section>
      <section className="cta">
        <div className="container">
          <h2>Your Support Creates Lasting Impact</h2>
          <p>We are committed to transparent, measurable and responsible use of every contribution.</p>
          <div className="button-row">
            <Link className="btn btn-donate" href="/donate">Donate Now</Link>
            <Link className="btn btn-outline-light" href="/impact">Explore Our Impact</Link>
          </div>
        </div>
      </section>
    </>
  )
}
