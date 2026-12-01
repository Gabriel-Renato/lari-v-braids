import { MapPin, Clock } from 'lucide-react'
import { brand, contact, whatsappUrl } from '../config/site.js'
import Logo from './Logo.jsx'
import { InstagramIcon, WhatsAppIcon } from './Icons.jsx'

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: contact.instagram, Icon: InstagramIcon },
    { label: 'WhatsApp', href: whatsappUrl(), Icon: WhatsAppIcon },
  ]
  return (
    <footer className="border-t border-gold/30 bg-[#1f0509] px-5 pb-8 pt-14 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:justify-between">
        <Logo />
        <p className="text-sm tracking-wide text-cream/85 md:border-l md:border-gold/40 md:pl-8">{brand.tagline}</p>
        <div className="flex gap-5 text-cream">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="transition hover:text-gold"><Icon size={24} /></a>
          ))}
        </div>
      </div>

      {(contact.address || contact.hours) && (
        <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center gap-3 text-xs text-cream/70 md:flex-row md:justify-center md:gap-10">
          {contact.address && <p className="flex items-center gap-2"><MapPin size={14} className="text-gold" />{contact.address}</p>}
          {contact.hours && <p className="flex items-center gap-2"><Clock size={14} className="text-gold" />{contact.hours}</p>}
        </div>
      )}

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-gold/15 pt-6 text-[11px] text-cream/50 sm:flex-row">
        <p>© {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.</p>
        <p>Desenvolvido por {brand.creditName}</p>
      </div>
    </footer>
  )
}
