import { defineField, defineType } from 'sanity'

export const annualReportType = defineType({
  name: 'annualReport',
  title: 'Publication',
  type: 'document',
  fields: [
    defineField({
      name: 'reportType',
      title: 'Report type',
      type: 'string',
      initialValue: 'annual',
      options: { list: [
        { title: 'Annual Report', value: 'annual' },
        { title: 'Insider Report', value: 'insider' },
      ], layout: 'radio' },
      description: 'Annual reports appear for 2026, 2025 and 2024. Insider reports appear for 2026, Q1–Q4. Existing reports default to Annual Report.',
      validation: rule => rule.custom(value => !value || ['annual', 'insider'].includes(value) || 'Choose Annual Report or Insider Report.'),
    }),
    defineField({ name: 'year', title: 'Year', type: 'number', validation: r => r.required().min(2020).max(2100) }),
    defineField({
      name: 'quarter',
      title: 'Quarter',
      type: 'number',
      options: { list: [1, 2, 3, 4].map(value => ({ title: `Q${value}`, value })) },
      hidden: ({ document }) => document?.reportType !== 'insider',
      validation: rule => rule.custom((value, context) => {
        if (context.document?.reportType !== 'insider') return true
        return value !== undefined && Number.isInteger(value) && value >= 1 && value <= 4
          ? true : 'Select a quarter for this insider report.'
      }),
    }),
    defineField({ name: 'title', title: 'Report title', type: 'string', validation: r => r.required() }),
    defineField({ name: 'summary', title: 'Summary', type: 'text', rows: 5 }),
    defineField({ name: 'cover', title: 'Cover image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'reportFile', title: 'Report PDF', type: 'file', options: { accept: '.pdf' },
      validation: rule => rule.custom(async (value, context) => {
        const asset = value?.asset
        if (!asset?._ref) return true
        const metadata = await context.getClient({ apiVersion: '2026-09-01' })
          .fetch<{ mimeType: string } | null>('*[_id == $id][0]{mimeType}', { id: asset._ref })
        return metadata?.mimeType === 'application/pdf' || 'Please upload a PDF document.'
      }),
    }),
  ],
  preview: {
    select: { title: 'title', year: 'year', reportType: 'reportType', quarter: 'quarter', media: 'cover' },
    prepare({ title, year, reportType, quarter, media }) {
      return { title, subtitle: [reportType === 'insider' ? 'Insider Report' : 'Annual Report', year, reportType === 'insider' && quarter ? `Q${quarter}` : ''].filter(Boolean).join(' · '), media }
    },
  },
})
