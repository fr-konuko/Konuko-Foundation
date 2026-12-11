import { cache } from 'react'
import { programs as referencePrograms } from '@/data/site'
import { getSanityClient } from '@/sanity/lib/client'
import { PROGRAMS_QUERY } from '@/sanity/lib/queries'

type SanityProgram = {
  _id: string
  title: string
  slug?: { current?: string } | string | null
  summary?: string
  imageUrl?: string
}

export type Program = {
  key: string
  title: string
  slug: string
  text: string
  image: string
}

export function programPath(program: Pick<Program, 'slug'>) {
  return `/programs/${encodeURIComponent(program.slug)}`
}

export const getPrograms = cache(async (): Promise<Program[]> => {
  const client = getSanityClient()
  const published = client
    ? await client.fetch<SanityProgram[]>(PROGRAMS_QUERY, {}, { next: { revalidate: 60 } })
    : []

  if (published.length) {
    return published.map((program, index) => ({
      key: program._id,
      title: program.title,
      slug: (typeof program.slug === 'string' ? program.slug : program.slug?.current)?.trim() || program._id,
      text: program.summary || referencePrograms[index % referencePrograms.length].text,
      image: program.imageUrl || referencePrograms[index % referencePrograms.length].image,
    }))
  }

  return referencePrograms.map(program => ({
    key: program.title,
    title: program.title,
    slug: program.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    text: program.text,
    image: program.image,
  }))
})

export async function getProgram(slug: string) {
  return (await getPrograms()).find(program => program.slug === slug || program.key === slug)
}
