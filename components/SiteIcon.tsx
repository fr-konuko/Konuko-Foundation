import { siteIcons } from '@/components/icons/phosphor-site-icons'

export type SiteIconName = keyof typeof siteIcons

type SiteIconProps = {
  name: SiteIconName
  size?: number
  className?: string
}

export function SiteIcon({ name, size = 32, className = '' }: SiteIconProps) {
  const icon = siteIcons[name]

  return (
    <svg className={`site-icon ${className}`.trim()} width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" data-site-icon={name}>
      <path d={icon.tone} opacity="0.2" />
      <path d={icon.detail} />
    </svg>
  )
}
