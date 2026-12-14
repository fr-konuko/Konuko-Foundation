'use client'

import { useEffect, useRef } from 'react'

export function CountUp({ value }: { value: string }) {
  const numberRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = numberRef.current
    const match = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/)
    if (!element || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const [, prefix, digits, suffix] = match
    const target = Number(digits.replaceAll(',', ''))
    if (!Number.isFinite(target)) return

    const decimals = digits.split('.')[1]?.length || 0
    const formatter = new Intl.NumberFormat('en-US', {
      useGrouping: digits.includes(','),
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
    let frame = 0
    let started = false

    function start() {
      if (started || !element) return
      started = true
      const startTime = performance.now()
      element.textContent = `${prefix}${formatter.format(0)}${suffix}`

      function tick(now: number) {
        if (!element) return
        const progress = Math.min(Math.max((now - startTime) / 1800, 0), 1)
        const eased = 1 - (1 - progress) ** 3
        const current = Math.floor(target * eased * 10 ** decimals) / 10 ** decimals
        element.textContent = progress === 1 ? value : `${prefix}${formatter.format(current)}${suffix}`
        if (progress < 1) frame = requestAnimationFrame(tick)
      }

      frame = requestAnimationFrame(tick)
    }

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            start()
            observer?.disconnect()
          }
        }, { threshold: 0.25 })

    if (observer) observer.observe(element)
    else start()

    return () => {
      observer?.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = value
    }
  }, [value])

  return <strong aria-label={value}><span ref={numberRef} aria-hidden="true">{value}</span></strong>
}
