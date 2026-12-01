import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, contact, whatsappUrl } from '../config/site.js'
import Logo from './Logo.jsx'
import { InstagramIcon, WhatsAppIcon } from './Icons.jsx'

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  const socials = [
    { label: 'Instagram', href: contact.instagram, Icon: InstagramIcon },
    { label: 'WhatsApp', href: whatsappUrl(), Icon: WhatsAppIcon },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/60 bg-wine/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Principal">
        <a href="#inicio" className="shrink-0" aria-label="Lari V Braids, início"><Logo /></a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`border-b pb-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold ${active === l.href ? 'border-gold text-gold-light' : 'border-transparent text-cream'}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-cream transition hover:text-gold"><Icon size={22} /></a>
          ))}
        </div>

        <button className="text-gold lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-wine lg:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-7 pb-16">
              {navLinks.map((l, i) => (
                <motion.a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }}
                  className="font-display text-3xl text-cream hover:text-gold">{l.label}</motion.a>
              ))}
              <button className="btn-gold mt-2" onClick={() => { setOpen(false); onBook() }}>Agendar meu horário</button>
              <div className="mt-4 flex gap-6 text-gold">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={26} /></a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
