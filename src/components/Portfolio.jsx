import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { portfolio, portfolioInitialCount, services } from '../config/site.js'
import Reveal from './Reveal.jsx'

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [current, setCurrent] = useState(null)

  const categories = useMemo(() => {
    const used = new Set(portfolio.map((p) => p.category))
    return [{ id: 'all', name: 'Todos' }, ...services.filter((s) => used.has(s.id))]
  }, [])

  const filtered = useMemo(() => portfolio.filter((p) => filter === 'all' || p.category === filter), [filter])
  const visible = expanded ? filtered : filtered.slice(0, portfolioInitialCount)
  const canExpand = !expanded && filtered.length > portfolioInitialCount

  const move = useCallback((dir) => {
    setCurrent((c) => (c === null ? c : (c + dir + filtered.length) % filtered.length))
  }, [filtered.length])

  useEffect(() => {
    if (current === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setCurrent(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [current, move])

  const photo = current !== null ? filtered[current] : null

  return (
    <section id="portfolio" className="bg-bordo px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Portfólio</p>
          <h2 className="section-title mt-5">Nossas <span className="font-semibold text-gold-light">tranças</span></h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar por estilo">
          {categories.map((c) => (
            <button key={c.id} role="tab" aria-selected={filter === c.id} onClick={() => { setFilter(c.id); setExpanded(false) }}
              className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition ${filter === c.id ? 'border-gold bg-gold text-wine' : 'border-gold/40 text-cream/80 hover:border-gold hover:text-gold'}`}>
              {c.name}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.button layout key={p.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45 }}
                onClick={() => setCurrent(filtered.indexOf(p))} aria-label={`Ampliar: ${p.alt}`}
                className={`group relative overflow-hidden rounded-xl ${i === 0 ? 'col-span-2 lg:col-span-1' : ''}`}>
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[1/1] w-full object-cover transition duration-700 group-hover:scale-105 sm:aspect-[4/4.2]" />
                <span className="absolute inset-0 bg-wine/0 transition group-hover:bg-wine/25" />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && <p className="mt-10 text-center text-cream/70">Nenhuma foto neste estilo ainda.</p>}

        {canExpand && (
          <div className="mt-12 text-center">
            <button className="btn-gold" onClick={() => setExpanded(true)}>Ver mais trabalhos</button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {photo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Visualização ampliada"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setCurrent(null)}>
            <button className="absolute right-4 top-4 text-cream hover:text-gold" aria-label="Fechar" onClick={() => setCurrent(null)}><X size={32} /></button>
            <button className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-wine/70 p-2 text-cream hover:text-gold sm:left-6" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); move(-1) }}><ChevronLeft size={30} /></button>
            <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-wine/70 p-2 text-cream hover:text-gold sm:right-6" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); move(1) }}><ChevronRight size={30} /></button>
            <motion.img key={photo.id + '-' + current} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} src={photo.src} alt={photo.alt}
              className="max-h-[85vh] max-w-full rounded-lg object-contain" onClick={(e) => e.stopPropagation()} />
            <p className="absolute bottom-5 text-xs tracking-widest text-cream/70">{current + 1} / {filtered.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
