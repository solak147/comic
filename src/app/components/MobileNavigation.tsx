'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { Locale } from '@/lib/i18n'
import LocaleSwitcher from './LocaleSwitcher'

type MobileNavigationProps = {
  initialLocale: Locale
  popularHref: string
  latestHref: string
  genresHref: string
  popularLabel: string
  latestLabel: string
  genresLabel: string
  menuLabel: string
  closeLabel: string
  languageLabel: string
}

export default function MobileNavigation({
  initialLocale,
  popularHref,
  latestHref,
  genresHref,
  popularLabel,
  latestLabel,
  genresLabel,
  menuLabel,
  closeLabel,
  languageLabel,
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const links = [
    { href: popularHref, label: popularLabel, icon: '🔥' },
    { href: latestHref, label: latestLabel, icon: '🆕' },
    { href: genresHref, label: genresLabel, icon: '▦' },
  ]

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={menuLabel}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition-colors hover:border-gray-600 hover:bg-gray-800 hover:text-orange-400"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
          <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {isOpen ? (
        <div className="fixed inset-0 z-[60] bg-black/60">
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full"
          />
          <aside
            id="mobile-navigation"
            aria-label={menuLabel}
            className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col overflow-y-auto border-r border-gray-800 bg-gray-900 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-800 pb-5">
              <p className="text-lg font-bold text-orange-400">📚 MangaRead</p>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => setIsOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 text-gray-200 transition-colors hover:border-gray-500 hover:bg-gray-800 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <nav className="mt-7">
              <p className="mb-3 px-1 text-xs font-semibold tracking-widest text-gray-400">{menuLabel}</p>
              <ul className="space-y-2">
                {links.map(({ href, label, icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className="group flex min-h-12 items-center gap-3 rounded-xl border border-gray-800 bg-gray-800/60 px-3 text-white transition-colors hover:border-gray-700 hover:bg-gray-800"
                    >
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-700 text-base">
                        {icon}
                      </span>
                      <span className="flex-1 text-sm font-semibold">{label}</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-gray-500 transition-colors group-hover:text-gray-200">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto border-t border-gray-800 pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-gray-100">{languageLabel}</p>
                <LocaleSwitcher label={languageLabel} initialLocale={initialLocale} />
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  )
}
