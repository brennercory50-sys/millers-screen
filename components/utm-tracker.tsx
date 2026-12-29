'use client'

import { useEffect } from 'react'
import { captureUtmFromUrl } from '@/lib/analytics'

export default function UtmTracker() {
  useEffect(() => {
    captureUtmFromUrl()
    window.addEventListener('ms-cookie-consent',captureUtmFromUrl)
    return ()=>window.removeEventListener('ms-cookie-consent',captureUtmFromUrl)
  }, [])
  return null
}
