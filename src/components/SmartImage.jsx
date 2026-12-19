import { useState } from 'react'

const FALLBACK_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%231D5C3F'/%3E%3Cstop offset='50%25' stop-color='%232D4F3E'/%3E%3Cstop offset='100%25' stop-color='%23B9382C'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g)'/%3E%3Ctext x='400' y='245' fill='%23ffffff' font-family='Georgia,serif' font-size='36' text-anchor='middle' opacity='0.9'%3EDiscover Italy%3C/text%3E%3Ctext x='400' y='285' fill='%23F6F0E5' font-family='sans-serif' font-size='16' text-anchor='middle' opacity='0.75'%3EPhotography unavailable offline%3C/text%3E%3C/svg%3E"

export default function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallback = FALLBACK_SVG,
}) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const resolvedSrc = !src || failed ? fallback : src

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!failed) {
          setFailed(true)
          setLoaded(true)
        }
      }}
      className={`${className} transition-opacity duration-500 ${loaded || failed ? 'opacity-100' : 'opacity-80'}`}
    />
  )
}
