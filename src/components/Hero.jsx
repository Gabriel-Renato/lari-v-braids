import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { brand, images } from '../config/site.js'
import Logo from './Logo.jsx'
import { Sparkle, Swirl } from './Icons.jsx'

export default function Hero({ onBook }) {
  return (
    <section id="inicio" className="relative overflow-hidden bg-wine pt-[72px]">
      <Swirl className="pointer-events-none absolute -left-10 top-10 h-64 w-32 opacity-60 sm:h-96 sm:w-48" />
      <Swirl flip className="pointer-events-none absolute -right-16 bottom-0 hidden h-72 w-36 opacity-50 md:block" />

      <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-4 px-5 lg:grid-cols-2 lg:px-8">
        <div className="relative z-10 pb-6 pt-12 lg:py-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="pl-8">
            <h1 className="sr-only">{brand.name}</h1>
            <Logo size="lg" />
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }}
            className="mt-10 max-w-md font-display text-2xl leading-snug text-cream sm:text-3xl">
            {brand.heroText}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button onClick={() => onBook()} className="btn-gold">Agendar meu horário <ArrowRight size={16} /></button>
            <a href="#portfolio" className="border-b border-gold/60 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-gold-light transition hover:border-gold hover:text-gold">
              Conheça nossos trabalhos
            </a>
          </motion.div>
          <Sparkle className="absolute right-4 top-1/2 hidden animate-pulse lg:block" size={34} />
        </div>

        <motion.div initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-5 h-[70vh] min-h-[420px] lg:mx-0 lg:h-[calc(100vh-72px)]">
          {/* TODO: trocar images.hero pela fotografia final em alta resolução */}
          <img src={images.hero} alt="Modelo com tranças afro em enquadramento editorial" fetchpriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[60%_20%]"
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, #000 28%), linear-gradient(to top, transparent 0%, #000 22%)', maskComposite: 'intersect', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 28%), linear-gradient(to top, transparent 0%, #000 22%)', WebkitMaskComposite: 'source-in' }} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine via-transparent to-transparent lg:hidden" />
        </motion.div>
      </div>
    </section>
  )
}
