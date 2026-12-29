'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

export default function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  const [consent,setConsent]=useState(false)
  useEffect(()=>{const sync=()=>{try{setConsent(localStorage.getItem('ms_cookie_consent')==='accepted')}catch{setConsent(false)}};sync();window.addEventListener('ms-cookie-consent',sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener('ms-cookie-consent',sync);window.removeEventListener('storage',sync)}},[])
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId) || !consent) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  )
}
