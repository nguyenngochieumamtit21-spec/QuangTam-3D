import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { Phone, Tag } from '../data/phones'
import { formatVND } from '../lib/format'
import PhoneArt from './PhoneArt'
import Phone3D from './Phone3D'

const tagStyle: Record<Tag, string> = {
  Mới: 'bg-neon-sky/20 text-sky-200 ring-neon-sky/50',
  'Like New': 'bg-emerald-400/20 text-emerald-200 ring-emerald-300/50',
  Hot: 'bg-rose-500/25 text-rose-200 ring-rose-400/50',
}

interface Props { phone: Phone; index: number; onQuickView: (p: Phone) => void }

export default function PhoneCard({ phone, index, onQuickView }: Props) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  return (
    <motion.div
      layout
      initial={false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
    >
      <motion.article
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onMouseLeave={() => { mx.set(0); my.set(0) }}
        className="group relative rounded-2xl p-px transition-shadow duration-300 hover:shadow-[0_0_36px_-4px_rgba(124,58,237,.55)]"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-violet via-white/10 to-neon-sky opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative flex h-full flex-col rounded-[15px] bg-[#0a0a23]/80 p-5 backdrop-blur-xl">
          <span className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tagStyle[phone.tag]}`}>
            {phone.tag}
          </span>

          <div className="flex h-56 items-center justify-center">
            {phone.image ? (
              <img src={phone.image} alt={phone.name} className="mx-auto h-56 w-full object-contain" />
            ) : phone.model3d ? (
              <Phone3D src={phone.model3d} alt={phone.name} height={224} interactive={false} />
            ) : (
              <PhoneArt
                color={phone.colors[0].hex}
                className="h-full drop-shadow-[0_10px_30px_rgba(124,58,237,.35)] transition duration-300 group-hover:scale-105"
              />
            )}
          </div>

          <p className="mt-3 text-sm text-slate-300">{phone.brand}</p>
          <h3 className="text-lg font-semibold text-white">{phone.name}</h3>
          <p className="mt-1 text-sm text-slate-300">{phone.storage}</p>

          <p className="mt-4 text-2xl font-bold text-white">{formatVND(phone.price)}</p>
          <button
            onClick={() => onQuickView(phone)}
            className="btn mt-4 w-full border border-white/20 text-white hover:border-neon-sky/70 hover:bg-white/10"
          >
            Xem nhanh thông số
          </button>
        </div>
      </motion.article>
    </motion.div>
  )
}
