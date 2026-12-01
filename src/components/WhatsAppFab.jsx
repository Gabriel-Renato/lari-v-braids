import { motion } from 'framer-motion'
import { whatsappUrl } from '../config/site.js'
import { WhatsAppIcon } from './Icons.jsx'

export default function WhatsAppFab() {
  return (
    <motion.a href={whatsappUrl('Olá! Vim pelo site e gostaria de mais informações.')} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring' }} whileHover={{ scale: 1.08 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-wine shadow-[0_10px_30px_-6px_rgba(0,0,0,0.6)]">
      <WhatsAppIcon size={28} />
    </motion.a>
  )
}
