import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Send } from 'lucide-react'
import { services, lengths, timeSlots, whatsappUrl } from '../config/site.js'

const empty = { name: '', phone: '', style: '', length: '', date: '', time: '', notes: '' }

const fieldCls = 'w-full rounded-lg border border-gold/30 bg-wine/60 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold'
const labelCls = 'mb-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light'

function formatDate(iso) {
  if (!iso) return 'A combinar'
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export function buildMessage(f) {
  const styleName = services.find((s) => s.id === f.style)?.name ?? f.style
  return [
    'Olá! Gostaria de consultar a disponibilidade para um agendamento.',
    '',
    `Nome: ${f.name}`,
    `Estilo: ${styleName || 'A definir'}`,
    `Comprimento: ${f.length || 'A definir'}`,
    `Data desejada: ${formatDate(f.date)}`,
    `Horário: ${f.time || 'A combinar'}`,
    `Observações: ${f.notes.trim() || 'Nenhuma'}`,
  ].join('\n')
}

export default function BookingModal({ open, initialStyle, onClose }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) { setForm({ ...empty, style: initialStyle || '' }); setErrors({}) }
  }, [open, initialStyle])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Informe seu nome.'
    if (form.phone.replace(/\D/g, '').length < 10) errs.phone = 'Informe um telefone com DDD.'
    if (!form.style) errs.style = 'Escolha um estilo.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    window.open(whatsappUrl(buildMessage(form)), '_blank', 'noopener,noreferrer')
    onClose()
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 sm:items-center sm:p-4" onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-labelledby="booking-title"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[94vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-gold/40 bg-bordo p-6 sm:rounded-3xl sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <h2 id="booking-title" className="font-display text-3xl text-cream">Consultar disponibilidade</h2>
                <p className="mt-1 text-xs text-cream/70">Sua solicitação será enviada pelo WhatsApp. O horário só é confirmado após a resposta da profissional.</p>
              </div>
              <button onClick={onClose} aria-label="Fechar" className="text-cream hover:text-gold"><X size={26} /></button>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
              <div>
                <label className={labelCls} htmlFor="bk-name">Nome</label>
                <input id="bk-name" className={fieldCls} value={form.name} onChange={set('name')} placeholder="Seu nome" autoComplete="name" />
                {errors.name && <p className="mt-1 text-xs text-gold-light">{errors.name}</p>}
              </div>
              <div>
                <label className={labelCls} htmlFor="bk-phone">Telefone</label>
                <input id="bk-phone" type="tel" className={fieldCls} value={form.phone} onChange={set('phone')} placeholder="(00) 00000-0000" autoComplete="tel" />
                {errors.phone && <p className="mt-1 text-xs text-gold-light">{errors.phone}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="bk-style">Estilo desejado</label>
                  <select id="bk-style" className={fieldCls} value={form.style} onChange={set('style')}>
                    <option value="">Selecione</option>
                    {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  {errors.style && <p className="mt-1 text-xs text-gold-light">{errors.style}</p>}
                </div>
                <div>
                  <label className={labelCls} htmlFor="bk-length">Comprimento</label>
                  <select id="bk-length" className={fieldCls} value={form.length} onChange={set('length')}>
                    <option value="">Selecione</option>
                    {lengths.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="bk-date">Data de preferência</label>
                  <input id="bk-date" type="date" min={today} className={fieldCls} value={form.date} onChange={set('date')} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="bk-time">Horário de preferência</label>
                  <select id="bk-time" className={fieldCls} value={form.time} onChange={set('time')}>
                    <option value="">Selecione</option>
                    {timeSlots.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls} htmlFor="bk-notes">Observações adicionais</label>
                <textarea id="bk-notes" rows={3} className={fieldCls} value={form.notes} onChange={set('notes')} placeholder="Cor, espessura, referência de foto..." />
              </div>
              <button type="submit" className="btn-gold w-full">Enviar pelo WhatsApp <Send size={15} /></button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
