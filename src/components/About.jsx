import { ArrowRight } from 'lucide-react'
import { aboutText, images, brand } from '../config/site.js'
import Reveal from './Reveal.jsx'
import { Crown } from './Icons.jsx'

export default function About() {
  return (
    <section id="sobre" className="bg-bordo px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-12">
        <Reveal className="relative md:col-span-5">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-2xl border border-gold/50" />
          {/* TODO: foto real da trancista */}
          <img src={images.about} alt={`Profissional ${brand.name}`} loading="lazy" className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-2xl object-cover" />
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-7 md:pl-8">
          <p className="eyebrow">Sobre</p>
          <h2 className="section-title mt-5">{aboutText.title}</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85">{aboutText.body}</p>
          <div className="mt-8 flex items-center gap-3">
            <Crown size={22} />
            <span className="font-script text-4xl text-gold-light">{brand.shortName}</span>
          </div>
          <a href="#portfolio" className="btn-gold mt-9">Conheça meu trabalho <ArrowRight size={16} /></a>
        </Reveal>
      </div>
    </section>
  )
}
