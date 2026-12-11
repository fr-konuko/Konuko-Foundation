import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProgramIcon } from '@/components/ProgramIcon'
import { getProgram, getPrograms, programPath } from '@/lib/programs'

export const revalidate = 60

type ProgramPageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const program = await getProgram((await params).slug)
  if (!program) notFound()
  return { title: program.title, description: program.text }
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const program = await getProgram((await params).slug)
  if (!program) notFound()
  const otherPrograms = (await getPrograms()).filter(item => item.key !== program.key)

  return (
    <main className="program-detail">
      <section className="program-detail-hero">
        <div className="container">
          <Link className="text-link program-back-link" href="/programs"><span aria-hidden="true">←</span> All programs</Link>
          <div className="program-detail-layout">
            <div>
              <div className="program-heading"><ProgramIcon title={program.title} /><span className="eyebrow">OUR PROGRAMS</span></div>
              <h1>{program.title}</h1>
              <p className="program-detail-summary">{program.text}</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="program-detail-image" src={program.image} alt="" width={720} height={480} />
          </div>
        </div>
      </section>
      <section className="section program-detail-body">
        <div className="container program-detail-columns">
          <div>
            <span className="eyebrow">GET INVOLVED</span>
            <h2>Be part of this program.</h2>
            <p>Your time, skills or resources can help create opportunity. Contact our team to discuss how you can support {program.title.toLowerCase()}.</p>
            <div className="button-row">
              <Link className="btn btn-primary" href="/contact">Get involved <span aria-hidden="true">↗</span></Link>
              <Link className="btn btn-outline" href="/donate">Support this program <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          {otherPrograms.length > 0 && (
            <aside className="program-related" aria-labelledby="other-programs-heading">
              <h2 id="other-programs-heading">Explore other programs</h2>
              <div className="program-related-list">
                {otherPrograms.map(item => (
                  <Link key={item.key} href={programPath(item)}>
                    <ProgramIcon title={item.title} /><span>{item.title}</span><span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
      </section>
    </main>
  )
}
