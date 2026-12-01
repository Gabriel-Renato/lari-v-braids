import { CalendarDays, ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { Swirl } from './Icons.jsx'

export default function FinalCTA({ onBook }) {
  return (
    <section className="bg-bordo px-5 py-20 lg:px-8">
      <Reveal className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 overflow-hidden rounded-[2rem] bg-gold px-8 py-12 text-center text-wine md:flex-row md:text-left lg:px-14">
        <Swirl className="pointer-events-none absolute -left-10 -top-6 h-40 w-20 opacity-25 [&_path]:stroke-wine" />
        <CalendarDays size={64} strokeWidth={1.2} className="relative shrink-0" />
        <div className="relative flex-1">
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Seu próximo visual começa aqui.</h2>
          <p className="mt-3 text-sm text-wine/85 sm:text-base">Realce sua beleza, expresse sua identidade e transforme sua autoestima.</p>
        </div>
        <button className="btn-dark relative shrink-0" onClick={() => onBook()}>Agendar agora <ArrowRight size={16} /></button>
      </Reveal>
    </section>
  )
}
