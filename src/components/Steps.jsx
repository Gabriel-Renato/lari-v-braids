import { steps } from '../config/site.js'
import Reveal from './Reveal.jsx'

export default function Steps({ onBook }) {
  return (
    <section id="agendamento" className="bg-wine px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Agendamento</p>
          <h2 className="section-title mt-5">Como funciona</h2>
        </Reveal>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-[1.35rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gold/40 max-md:block md:left-[12%] md:right-[12%] md:top-[1.35rem] md:h-px md:w-auto" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold bg-wine font-display text-xl text-gold">{i + 1}</span>
              <div>
                <h3 className="font-display text-xl text-cream">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 text-center">
          <button className="btn-gold" onClick={() => onBook()}>Solicitar meu horário</button>
        </Reveal>
      </div>
    </section>
  )
}
