import { SiteIcon } from '@/components/SiteIcon'

export function ProgramIcon({ title }: { title: string }) {
  const subject = title.toLowerCase()
  const kind = /internet|connect|wi-?fi|broadband/.test(subject) ? 'wifi'
    : /technology|digital|computer|device|laptop/.test(subject) ? 'laptop'
    : /community|well.?being|outreach/.test(subject) ? 'community'
    : /learning|mentor|scholar|tutor/.test(subject) ? 'graduation'
    : 'book'

  return (
    <span className="icon-chip" aria-hidden="true" data-program-icon={kind}>
      <SiteIcon name={kind} />
    </span>
  )
}
