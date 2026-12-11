'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const links = [
  ['About', '/about'],
  ['Our work', '/programs'],
  ['Impact', '/impact'],
  ['Volunteer', '/volunteer'],
  ['Gallery', '/gallery'],
  ['Publications', '/publications'],
  ['Contact', '/contact'],
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    if (menuOpen) document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Konuko Foundation home">
          <Image
            src="/images/konuko-foundation-unity-logo.png"
            alt="Konuko Foundation"
            width={1976}
            height={796}
            sizes="(max-width: 900px) 127.5px, 161.25px"
            priority
            className="brand-logo"
          />
        </Link>
        <nav aria-label="Main navigation" className="desktop-navigation">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={pathname === href ? 'active' : ''}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/donate" className="btn btn-primary nav-donate">Make a difference <span aria-hidden="true">↗</span></Link>
        <button
          ref={toggleRef}
          type="button"
          className="v2-menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="v2-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {menuOpen && (
        <nav id="v2-mobile-navigation" className="v2-mobile-navigation" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href="/donate" onClick={() => setMenuOpen(false)}>Donate Now</Link>
        </nav>
      )}
    </header>
  )
}
