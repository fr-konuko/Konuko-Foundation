import { SiteIcon } from '@/components/SiteIcon'
import { PageHero } from '@/components/PageHero'
import { ContactForm } from '@/components/ContactForm'
import Link from 'next/link'

const roles = [
  ['book', 'Education Mentor', 'Support learners through tutoring, homework help and mentoring.', 'On-site · Weekly'],
  ['laptop', 'Digital Trainer', 'Teach practical computer and internet skills.', 'On-site · Monthly'],
  ['camera', 'Content Creator', 'Document stories, programs and impact through media.', 'Remote · Flexible'],
  ['community', 'Outreach Coordinator', 'Support community outreach and field activities.', 'Field · Part-time'],
] as const

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        narrow={false}
        eyebrow="GET INVOLVED"
        title="Volunteer With Us"
        intro="Join a growing community of volunteers helping Konuko Foundation create practical opportunities for learners and communities."
      />
      <section className="section">
        <div className="container">
          <span className="eyebrow">● OPEN ROLES</span>
          <h2>How You Can Help</h2>
          <div className="grid two">
            {roles.map(([icon, title, description, schedule]) => (
              <article className="role-card" key={title}>
                <div className="program-heading"><SiteIcon name={icon} /><h3>{title}</h3></div>
                <p>{description}</p>
                <span>{schedule}</span>
                <Link className="text-link" href="#application">Express your interest <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section form-section" id="application">
        <div className="container narrow">
          <span className="eyebrow">● APPLY NOW</span>
          <h2>Let’s make a difference together.</h2>
          <p>Tell us which role interests you, a little about your skills, and when you’re available. Start a conversation with our team.</p>
          <ContactForm defaultSubject="Volunteer" />
        </div>
      </section>
    </>
  )
}
