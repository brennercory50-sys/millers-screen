'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, MessageSquare } from 'lucide-react'
import QuickQuote from './quick-quote'

export default function MobileCTABar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 lg:hidden z-40 safe-area-bottom">
        <div className="flex bg-bg-0 border-t border-line shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
          {/* Stays a real link so it still works without JavaScript or <dialog> support. */}
          <Link
            href="/contact#form"
            aria-haspopup="dialog"
            onClick={e => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return
              e.preventDefault()
              setOpen(true)
            }}
            className="flex-1 min-w-0 flex items-center justify-center gap-2 min-h-[56px] bg-accent-red text-white font-bold text-sm min-[390px]:text-base border-r border-line active:bg-accent-red-hover transition-colors"
          >
            <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
            Get Quote
          </Link>
          <a
            href="tel:386-756-8770"
            className="flex-1 min-w-0 flex items-center justify-center gap-2 min-h-[56px] bg-panel text-text-primary font-bold text-sm min-[390px]:text-base active:bg-steel-highlight transition-colors"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            386-756-8770
          </a>
        </div>
      </div>
      <QuickQuote open={open} onClose={() => setOpen(false)} />
    </>
  )
}
