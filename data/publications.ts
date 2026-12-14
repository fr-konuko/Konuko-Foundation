// Planned slots keep the approved years and quarter order while Sanity supplies files and covers.
export type Publication = {
  id: string
  title: string
  year: number
  type: string
  quarter?: string
  fileUrl?: string
  coverUrl?: string
}

export type PublicationGroup = {
  id: string
  title: string
  reports: Publication[]
}

export const publicationGroups: PublicationGroup[] = [
  {
    id: 'annual',
    title: 'Annual Reports & Strategy',
    reports: [2026, 2025, 2024].map((year) => ({
      id: `annual-${year}`,
      title: `${year} Annual Report`,
      year,
      type: 'Annual Report',
    })),
  },
  {
    id: 'insider',
    title: 'Insider Reports',
    reports: [1, 2, 3, 4].map((quarter) => ({
      id: `insider-2026-${quarter}`,
      title: `Q${quarter} 2026 Insider Report`,
      year: 2026,
      type: 'Insider Report',
      quarter: `Q${quarter}`,
    })),
  },
]
