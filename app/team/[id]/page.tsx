import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FounderPortrait } from '@/components/FounderPortrait'
import { getSanityClient } from '@/sanity/lib/client'
import { FOUNDERS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

type FounderMessage = {
  _id: string
  name: string
  role?: string
  bio?: string
  message?: string
  photoUrl?: string
}

export default async function TeamMessagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const client = getSanityClient()
  const founders = client
    ? await client.fetch<FounderMessage[]>(FOUNDERS_QUERY, {}, { next: { revalidate: 60 } })
    : []
  const founder = founders.find(person => person._id === id)

  if (!founder) notFound()

  const bio = founder.bio?.trim()
  const message = founder.message?.trim()
  const hasBio = bio && !/^[-–—_.\s]+$/.test(bio)
  const hasMessage = message && !/^[-–—_.\s]+$/.test(message)

  return (
    <main className="founder-profile">
      <section className="founder-profile-hero">
        <div className="container">
          <Link className="founder-back-link" href="/about#founders"><span aria-hidden="true">←</span> All founders</Link>
          <div className="founder-profile-layout">
            <FounderPortrait name={founder.name} photoUrl={founder.photoUrl} sizes="(max-width: 700px) 200px, 280px" />
            <div className="founder-profile-intro">
              <span className="eyebrow">MEET OUR FOUNDERS</span>
              <h1>{founder.name}</h1>
              <p className="founder-role">{founder.role || 'Founder'}</p>
              {hasBio && <div className="founder-profile-bio">{bio}</div>}
              {hasMessage && <a className="text-link" href="#personal-message">Read my message <span aria-hidden="true">↓</span></a>}
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="personal-message" aria-labelledby="founder-message-heading">
        <article className="container narrow founder-letter">
          <span className="eyebrow">IN MY OWN WORDS</span>
          <h2 id="founder-message-heading">A message from {founder.name}</h2>
          <div className="full-story-text">{hasMessage ? message : 'A personal message will be shared here soon.'}</div>
          <div className="founder-signoff"><strong>{founder.name}</strong><span>{founder.role || 'Founder'}</span></div>
          <Link className="btn btn-outline" href="/about#founders">Meet the other founders <span aria-hidden="true">→</span></Link>
        </article>
      </section>
    </main>
  )
}
