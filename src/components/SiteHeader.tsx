'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { OpenDrawerButton } from './ContactDrawer'
import { SITE } from '@/data/site'

const NAV = [
  { href: '#gran-altura', label: 'Edificios de altura' },
  { href: '#empresa', label: 'La empresa' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#obras', label: 'Obras terminadas' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const sobreFoto = isHome || pathname.startsWith('/gran-altura/') || pathname.startsWith('/trabajos/')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!sobreFoto) return
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [sobreFoto])

  return (
    <header className={`site-header${!sobreFoto ? ' solid' : ''}${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav">
        <Link href="/" className="brand" aria-label={SITE.nombre}>
          <img src="/logo/ads-logo-nav.png" alt={SITE.nombre} />
        </Link>
        <div className="nav-links">
          {NAV.map((n) => (
            <Link key={n.href} href={isHome ? n.href : `/${n.href}`}>
              {n.label}
            </Link>
          ))}
        </div>
        <OpenDrawerButton className="nav-cta">Conversemos</OpenDrawerButton>
      </nav>
    </header>
  )
}
