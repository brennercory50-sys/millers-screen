'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

// --- Nav Data ---

const services = [
  { label: 'Pool Enclosures', href: '/pool-enclosures' },
  { label: 'Screen Rooms', href: '/screen-rooms' },
  { label: 'Rescreening', href: '/rescreen' },
  { label: 'Repairs', href: '/repair' },
  { label: 'Concrete / Pavers', href: '/concrete-pavers' },
  { label: 'MegaView®', href: '/megaview' },
]

type NavItem = {
  label: string
  href?: string
  hasDropdown?: boolean
  featured?: boolean
}

const navItems: NavItem[] = [
  { label: 'Services', hasDropdown: true },
  { label: 'MegaView®', href: '/megaview', featured: true },
  { label: 'Projects', href: '/showcase' },
  { label: 'Financing', href: '/financing' },
  { label: 'Resources', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

// --- cx utility ---
function cx(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

// --- Header ---
export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setIsMenuOpen(false)
    setIsMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false)
      }
    }
    if (isServicesOpen) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [isServicesOpen])

  useEffect(() => {
    function onEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsServicesOpen(false)
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [])

  // 200ms hover-intent to prevent dropdown flicker
  const onServicesEnter = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setIsServicesOpen(true)
  }, [])

  const onServicesLeave = useCallback(() => {
    closeTimerRef.current = setTimeout(() => setIsServicesOpen(false), 200)
  }, [])

  const toggleMenu = useCallback(() => setIsMenuOpen(p => !p), [])
  const toggleMobileServices = useCallback(() => setIsMobileServicesOpen(p => !p), [])

  const isActive = useCallback(
    (href: string) => pathname === href || pathname.startsWith(href + '/'),
    [pathname]
  )

  const desktopLinkCls = (href: string, featured?: boolean) => {
    if (featured) {
      return cn(
        'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 text-white',
        isActive(href) ? 'bg-accent-red-hover' : 'bg-accent-red hover:bg-accent-red-hover'
      )
    }
    return cn(
      'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150',
      isActive(href) ? 'text-red-300 bg-white/10 font-semibold' : 'text-text-primary hover:text-red-300 hover:bg-white/10'
    )
  }

  const dropdownItemCls = (href: string) =>
    cn(
      'block px-4 py-2.5 text-sm transition-colors duration-150',
      isActive(href) ? 'text-red-300 bg-white/10 font-medium' : 'text-text-primary hover:text-red-300 hover:bg-white/10'
    )

  const mobileLinkCls = (href: string, featured?: boolean) => {
    if (featured) {
      return cn(
        'block px-4 py-3 rounded-lg text-sm font-medium mb-1 transition-colors duration-150 text-white',
        isActive(href) ? 'bg-accent-red-hover' : 'bg-accent-red hover:bg-accent-red-hover'
      )
    }
    return cn(
      'block px-4 py-3 rounded-lg text-sm font-medium mb-1 transition-colors duration-150',
      isActive(href) ? 'text-red-300 bg-white/10 font-semibold' : 'text-text-primary hover:text-red-300 hover:bg-white/10'
    )
  }

  const mobileDropdownItemCls = (href: string) =>
    cn(
      'block px-3 py-2.5 rounded-md text-sm transition-colors duration-150',
      isActive(href) ? 'text-red-300 bg-white/10 font-medium' : 'text-muted hover:text-red-300 hover:bg-white/10'
    )

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 bg-bg-0 border-b border-line transition-shadow duration-300',
          isScrolled ? 'shadow-md' : 'shadow-sm'
        )}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Miller's Screen - Home">
              <Image
                src="/logo.png"
                alt="Miller's Screen logo"
                width={140}
                height={40}
                priority
                className="omega-brand-logo h-10 w-auto"
              />
            </Link>

            <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
              {navItems.map(item => {
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.label}
                      ref={servicesRef}
                      className="relative"
                      onMouseEnter={onServicesEnter}
                      onMouseLeave={onServicesLeave}
                    >
                      <button
                        id="services-menu-button"
                        aria-haspopup="true"
                        aria-expanded={isServicesOpen}
                        aria-controls="services-dropdown"
                        onClick={() => setIsServicesOpen(p => !p)}
                        className={cn(
                          'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150',
                          isServicesOpen ? 'text-red-300 bg-white/10' : 'text-text-primary hover:text-red-300 hover:bg-white/10'
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          size={16}
                          className={cn('transition-transform duration-200', isServicesOpen ? 'rotate-180' : '')}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence>
                        {isServicesOpen && (
                          <motion.div
                            id="services-dropdown"
                            role="menu"
                            aria-labelledby="services-menu-button"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.15, ease: 'easeOut' }}
                            className="absolute top-full left-0 mt-1 w-52 bg-panel rounded-xl shadow-xl border border-line py-2 z-[9999]"
                            onMouseEnter={onServicesEnter}
                            onMouseLeave={onServicesLeave}
                          >
                            {services.map(service => (
                              <Link
                                key={service.href}
                                href={service.href}
                                role="menuitem"
                                onClick={() => setIsServicesOpen(false)}
                                className={dropdownItemCls(service.href)}
                              >
                                {service.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    className={desktopLinkCls(item.href!, item.featured)}
                    aria-current={isActive(item.href!) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="tel:+13867568770"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-accent-red hover:bg-accent-red-hover text-white text-sm font-semibold rounded-lg transition-colors duration-150"
                aria-label="Call us"
              >
                <Phone size={16} aria-hidden="true" />
                <span className="hidden lg:inline">Call Now</span>
              </a>
              <Link href="/contact#form" className="hidden xl:inline-flex btn-primary text-sm">Request a quote</Link>
              <button
                onClick={toggleMenu}
                className="xl:hidden p-2 rounded-md text-text-primary hover:text-red-300 hover:bg-white/10 transition-colors duration-150"
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm xl:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            role="navigation"
            aria-label="Mobile navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: 'easeInOut' }}
            className="fixed top-0 right-0 h-[100dvh] w-80 max-w-[90vw] z-50 bg-panel shadow-2xl flex flex-col xl:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-line">
              <Link href="/" onClick={() => setIsMenuOpen(false)} aria-label="Home">
                <Image src="/logo.png" alt="Miller's Screen" width={120} height={36} className="omega-brand-logo h-9 w-auto" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-md text-muted hover:text-red-300 hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-4">
              {navItems.map(item => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="mb-1">
                      <button
                        onClick={toggleMobileServices}
                        aria-expanded={isMobileServicesOpen}
                        aria-controls="mobile-services-list"
                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-text-primary font-medium hover:bg-white/10 hover:text-red-300 transition-colors duration-150"
                      >
                        {item.label}
                        <ChevronDown
                          size={18}
                          className={cn('transition-transform duration-200', isMobileServicesOpen ? 'rotate-180' : '')}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isMobileServicesOpen && (
                          <motion.div
                            id="mobile-services-list"
                            key="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="ml-4 pl-4 border-l-2 border-line py-1">
                              {services.map(service => (
                                <Link
                                  key={service.href}
                                  href={service.href}
                                  onClick={() => setIsMenuOpen(false)}
                                  className={mobileDropdownItemCls(service.href)}
                                >
                                  {service.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href!}
                    onClick={() => setIsMenuOpen(false)}
                    className={mobileLinkCls(item.href!, item.featured)}
                    aria-current={isActive(item.href!) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            <div className="p-4 border-t border-line space-y-3">
              <a
                href="tel:+13867568770"
                className="flex items-center justify-center gap-2 w-full py-3 bg-accent-red hover:bg-accent-red-hover text-white font-semibold rounded-lg transition-colors duration-150"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Call us now"
              >
                <Phone size={18} aria-hidden="true" />
                Call Now
              </a>
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center w-full py-3 border-2 border-accent-red text-red-300 font-semibold rounded-lg hover:bg-white/10 transition-colors duration-150"
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="h-16 lg:h-20" aria-hidden="true" />
    </>
  )
}
