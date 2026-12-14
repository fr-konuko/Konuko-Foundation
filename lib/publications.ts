import { publicationGroups, type PublicationGroup } from '@/data/publications'
import { getSanityClient } from '@/sanity/lib/client'
import { REPORTS_QUERY } from '@/sanity/lib/queries'

type SanityPublication = {
  _id: string
  title?: string
  year: number
  reportType?: 'annual' | 'insider'
  quarter?: number
  coverUrl?: string
  fileUrl?: string
}

export async function getPublicationGroups(): Promise<{ groups: PublicationGroup[]; unavailable: boolean }> {
  const client = getSanityClient()
  if (!client) return { groups: publicationGroups, unavailable: true }

  try {
    const reports = await client.fetch<SanityPublication[]>(REPORTS_QUERY, {}, { next: { revalidate: 60 } })
    return {
      unavailable: false,
      groups: publicationGroups.map(group => ({
        ...group,
        reports: group.reports.map(slot => {
          // Results put the most recently updated document first for duplicate slots.
          const report = reports.find(report =>
            (report.reportType || 'annual') === group.id && report.year === slot.year &&
            (group.id !== 'insider' || `Q${report.quarter}` === slot.quarter),
          )
          return report ? {
            ...slot,
            title: report.title?.trim() || slot.title,
            coverUrl: report.coverUrl,
            fileUrl: report.fileUrl,
          } : slot
        }),
      })),
    }
  } catch {
    console.warn('Unable to load publications from Sanity; displaying planned report slots.')
    return { groups: publicationGroups, unavailable: true }
  }
}
