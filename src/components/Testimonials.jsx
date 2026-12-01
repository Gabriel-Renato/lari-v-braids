import { Star } from 'lucide-react'
import { testimonials } from '../config/site.js'
import Reveal from './Reveal.jsx'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section id="depoimentos" className="bg-bordo px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Depoimentos</p>
          <h2 className="section-title mt-5">Quem já viveu a experiência</h2>
        </Reveal>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1} className="text-center">
              <div className="flex justify-center gap-1 text-gold" aria-label={`${t.rating ?? 5} de 5 estrelas`}>
                {Array.from({ length: t.rating ?? 5 }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}
              </div>
              <p className="mt-5 font-display text-xl italic leading-relaxed text-cream">“{t.text}”</p>
              <div className="mt-6 flex items-center justify-center gap-3">
                {t.photo && <img src={t.photo} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />}
                <span className="text-xs uppercase tracking-[0.2em] text-gold-light">{t.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
