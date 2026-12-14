import { SiteIcon } from '@/components/SiteIcon'
import { ContactForm } from '@/components/ContactForm'
import CTA from '@/components/CTA'
import { PageHero } from '@/components/PageHero'
import { getSafeEmail, getSafePhone } from '@/lib/contact'
import { getSanityClient } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

type SiteSettings = {
  email?: string
  phone?: string
  ctaTitle?: string
  ctaText?: string
} | null

export default async function ContactPage() {
  const client = getSanityClient()
  const settings: SiteSettings = client
    ? await client.fetch(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 60 } })
    : null
  const email = getSafeEmail(settings?.email)
  const phone = getSafePhone(settings?.phone)

  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact Us"
        intro="Have a question, partnership idea or want to support our work? We’d love to hear from you."
      />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2>Send a Message</h2>
            <ContactForm />
          </div>
          <aside>
            <h2>Contact Information</h2>
            <div className="contact-card">
              <SiteIcon name="email" /><div><b>Email</b><span>{email && <a href={`mailto:${email}`}>{email}</a>}</span></div>
            </div>
            {phone && (
              <div className="contact-card">
                <SiteIcon name="phone" /><div><b>Phone</b><span><a href={`tel:${phone}`}>{phone}</a></span></div>
              </div>
            )}
            <div className="contact-card"><SiteIcon name="pin" /><div><b>Address</b><span>Rongo, Kenya</span></div></div>
            <iframe
              className="contact-map"
              title="Konuko Foundation location at Konuko Homestead"
              src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d670.3586406045815!2d34.631915435709665!3d-0.7015828507079638!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sus!4v1797228892390!5m2!1sen!2sus"
              width="600"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a href="https://maps.app.goo.gl/YXTdTzHzd46X7mMy8" target="_blank" rel="noopener noreferrer">
              View location on Google Maps <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </section>
      <CTA title={settings?.ctaTitle} text={settings?.ctaText} />
    </>
  )
}
