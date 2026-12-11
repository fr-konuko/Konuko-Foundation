import { ProgramIcon } from '@/components/ProgramIcon'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { getPrograms, programPath } from '@/lib/programs'

export const revalidate = 60

export default async function ProgramsPage() {
  const programs = await getPrograms()

  return (
    <>
      <PageHero
        eyebrow="OUR PROGRAMS"
        title="What We Do"
        intro="We focus on practical programs that strengthen learning, confidence and opportunity."
      />
      <section className="section">
        <div className="container">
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
                  <Link className="text-link" href={programPath(program)} aria-label={`Explore ${program.title}`}>Explore program <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
