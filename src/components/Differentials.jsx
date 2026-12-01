import { Gem, Heart, Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'

const items = [
  { Icon: Gem, label: 'Tranças com qualidade' },
  { Icon: Heart, label: 'Atendimento personalizado' },
  { Icon: Sparkles, label: 'Beleza e autoconfiança' },
]

export default function Differentials() {
  return (
    <section className="relative z-10 bg-wine px-5 pb-16 lg:px-8">
      <Reveal className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-gold/30 rounded-3xl border border-gold/30 bg-black/20 py-2 md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map(({ Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-3 px-6 py-7 text-center">
            <Icon size={34} strokeWidth={1} className="text-gold" />
            <span className="text-[13px] tracking-wide text-cream/90">{label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
