import { SiteIcon } from '@/components/SiteIcon'

const icons = { mission: 'target', vision: 'eye', community: 'community', accountability: 'chart' } as const

export function ValueIcon({ name }: { name: keyof typeof icons }) {
  return <SiteIcon name={icons[name]} className="value-icon" />
}
