export function WhatsAppIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5L3 21z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-.9.7c-.9-.4-1.8-1.3-2.2-2.2l.7-.9-1-2L9 8.5z" />
    </svg>
  )
}

export function InstagramIcon({ size = 20, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
    </svg>
  )
}

export function Crown({ className = '', size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 32" fill="none" stroke="#E9AC48" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 26L2 8l10 9 8-13 8 13 10-9-2 18H4z" />
      <path d="M4 29h32" />
      <circle cx="2" cy="7" r="1.3" fill="#E9AC48" />
      <circle cx="20" cy="3" r="1.3" fill="#E9AC48" />
      <circle cx="38" cy="7" r="1.3" fill="#E9AC48" />
    </svg>
  )
}

export function Sparkle({ className = '', size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 2c1.2 10 8 16.8 18 18-10 1.2-16.8 8-18 18-1.2-10-8-16.8-18-18C12 18.8 18.8 12 20 2z" fill="#F5D18B" />
    </svg>
  )
}

export function Swirl({ className = '', flip = false }) {
  return (
    <svg viewBox="0 0 200 300" fill="none" stroke="#E9AC48" strokeWidth="10" strokeLinecap="round" className={className} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <path d="M10 10c70 20 120 70 110 140-8 55-60 85-110 140" opacity=".9" />
      <path d="M40 10c60 30 90 80 80 130" opacity=".5" strokeWidth="6" />
    </svg>
  )
}
