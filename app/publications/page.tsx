import Link from 'next/link'
import Image from 'next/image'
import { getPublicationGroups } from '@/lib/publications'
import styles from './publications.module.css'

export const metadata = { title: 'Publications' }
export const revalidate = 60

export default async function PublicationsPage() {
  const { groups, unavailable } = await getPublicationGroups()
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container"><h1>Reports</h1></div>
      </section>
      <div className={`container ${styles.library}`}>
        {unavailable && <p className={styles.previewNote} role="status">Report downloads are temporarily unavailable. Please try again shortly.</p>}
        {groups.map((group) => (
          <section className={styles.reportSection} key={group.id} aria-labelledby={`${group.id}-heading`}>
            <h2 id={`${group.id}-heading`}>{group.title}</h2>
            <div className={styles.reportGrid}>
              {group.reports.map((report) => (
                <article className={styles.reportCard} key={report.id}>
                  <div className={`${styles.cover} ${group.id === 'insider' ? styles.insiderCover : ''}`} aria-hidden="true">
                    {report.coverUrl ? (
                      <Image className={styles.coverImage} src={report.coverUrl} alt="" fill sizes="(max-width: 600px) calc(100vw - 44px), (max-width: 900px) 50vw, 400px" />
                    ) : <>
                    <span className={styles.brand}>KONUKO FOUNDATION</span>
                    <div>
                      <span className={styles.coverType}>{report.type}</span>
                      <strong>{report.year}</strong>
                      {report.quarter && <span className={styles.quarter}>{report.quarter}</span>}
                    </div>
                    <span className={styles.coverFootnote}>Community. Opportunity. Impact.</span>
                    </>}
                  </div>
                  <h3>{report.title}</h3>
                  {report.fileUrl ? (
                    <a className={styles.pdfLink} href={report.fileUrl} target="_blank" rel="noopener noreferrer" aria-label={`View PDF: ${report.title} (opens in a new tab)`}>View PDF</a>
                  ) : (
                    <div className={styles.pendingDownload}>
                      <button className={styles.pdfLink} type="button" disabled aria-label={`View PDF: ${report.title} — coming soon`}>View PDF</button>
                      <span>Coming soon</span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className={styles.support}>
        <div className="container">
          <h2>When communities lead, opportunity grows.</h2>
          <Link className="btn btn-donate" href="/donate">Support Konuko</Link>
        </div>
      </section>
    </div>
  )
}
