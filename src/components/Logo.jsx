import { brand } from '../config/site.js'
import { Crown } from './Icons.jsx'

export default function Logo({ size = 'md', className = '' }) {
  if (brand.logo) return <img src={brand.logo} alt={brand.name} className={className} style={{ height: size === 'lg' ? 120 : 44 }} />
  const big = size === 'lg'
  return (
    <span className={`relative inline-flex flex-col items-center leading-none ${className}`} aria-label={brand.name}>
      <Crown size={big ? 40 : 18} className={`absolute ${big ? '-left-8 -top-2 -rotate-12' : '-left-3 -top-2 -rotate-12'}`} />
      <span className={`font-script text-gold-light ${big ? 'text-[5.5rem] sm:text-[7.5rem]' : 'text-4xl'}`}>Lari V</span>
      <span className={`font-display uppercase text-gold-light ${big ? 'mt-1 text-2xl tracking-[0.6em] pl-[0.6em]' : '-mt-1 text-[10px] tracking-[0.5em] pl-[0.5em]'}`}>Braids</span>
    </span>
  )
}
