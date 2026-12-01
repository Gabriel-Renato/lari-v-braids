import { services, priceFallback } from '../config/site.js'
import Reveal from './Reveal.jsx'

export default function Services({ onBook }) {
  return (
    <section id="servicos" className="bg-wine px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Serviços</p>
          <h2 className="section-title mt-5">Estilos que contam a sua história</h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 0.08} className={i % 3 === 1 ? 'lg:translate-y-8' : ''}>
              <article className="group relative overflow-hidden rounded-2xl">
                <img src={s.image} alt={s.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/50 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-2xl text-cream">{s.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-cream/80">{s.description}</p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-gold-light">{s.price ?? priceFallback}</p>
                  <button onClick={() => onBook(s.id)} className="mt-4 border-b border-gold pb-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold transition hover:text-gold-light">
                    Consultar disponibilidade
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
