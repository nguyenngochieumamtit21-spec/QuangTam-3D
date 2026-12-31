import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { BadgeCheck, HeartHandshake, PackageCheck, Phone, RefreshCcw, ShieldCheck, Wrench, X } from 'lucide-react'
import { store, telHref } from '../data/store'
import { scrollToId } from '../lib/scroll'
import PhoneArt from './PhoneArt'

const icons = {
  genuine: BadgeCheck,
  repair: Wrench,
  service: HeartHandshake,
  warranty: ShieldCheck,
  trade: RefreshCcw,
  parts: PackageCheck,
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }
const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const [noPhoto, setNoPhoto] = useState(false)
  const [imageOpen, setImageOpen] = useState(false)

  useEffect(() => {
    if (!imageOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setImageOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [imageOpen])

  return (
    <>
      <section id="home" ref={ref} className="relative flex min-h-screen items-center px-5 pb-28 pt-28 sm:px-8">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.15fr] lg:gap-12">
          <motion.div style={{ y: textY, opacity: fade }}>
            <motion.div variants={container} initial="hidden" animate="show">
              <motion.h1 variants={item} className="text-neon text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                {store.name}
              </motion.h1>
              <motion.p variants={item} className="mt-5 max-w-xl text-xl font-medium text-white sm:text-2xl">
                {store.slogan}
              </motion.p>
              <motion.p variants={item} className="mt-3 max-w-xl text-slate-300">{store.intro}</motion.p>

              <motion.ul variants={item} className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
                <li className="glass rounded-xl px-3 py-3">
                  <span className="block text-lg font-bold text-neon-sky sm:text-xl">~30 năm</span>
                  <span className="mt-1 block text-[11px] leading-snug text-slate-300 sm:text-xs">Hoạt động bền vững</span>
                </li>
                <li className="glass rounded-xl px-3 py-3">
                  <span className="block text-lg font-bold text-neon-sky sm:text-xl">3 cơ sở</span>
                  <span className="mt-1 block text-[11px] leading-snug text-slate-300 sm:text-xs">Có mặt tại Hương Khê</span>
                </li>
                <li className="glass rounded-xl px-3 py-3">
                  <span className="block text-lg font-bold text-neon-sky sm:text-xl">100%</span>
                  <span className="mt-1 block text-[11px] leading-snug text-slate-300 sm:text-xs">Minh bạch giá & nguồn gốc</span>
                </li>
              </motion.ul>

              <motion.ul variants={item} className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-3">
                {store.commitments.map((c) => {
                  const Icon = icons[c.icon]
                  return (
                    <li key={c.title} className="glass rounded-2xl p-3 sm:p-4">
                      <Icon className="h-5 w-5 text-neon-sky" aria-hidden />
                      <p className="mt-2 text-sm font-semibold leading-snug text-white">{c.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{c.desc}</p>
                    </li>
                  )
                })}
              </motion.ul>

              <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToId('products')}
                  className="btn bg-gradient-to-r from-neon-violet to-neon-sky text-white shadow-[0_0_30px_-4px_rgba(124,58,237,.7)] hover:scale-105"
                >
                  Xem sản phẩm
                </button>
                <a href={telHref} className="btn glass text-white hover:border-neon-sky/70 hover:bg-white/10">
                  <Phone className="h-4 w-4" aria-hidden /> Gọi {store.hotline}
                </a>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass group relative aspect-[3/4] overflow-hidden rounded-3xl transition duration-500 hover:border-neon-sky/60 hover:shadow-[0_0_60px_-5px_rgba(124,58,237,.65),0_0_28px_rgba(56,189,248,.4)] lg:aspect-[4/5]">
              {!noPhoto ? (
                <button
                  type="button"
                  onClick={() => setImageOpen(true)}
                  aria-label={`Phóng to ảnh cửa hàng ${store.name}`}
                  className="absolute inset-0 h-full w-full cursor-zoom-in bg-black/10"
                >
                  <img
                    src="/images/store.jpg"
                    alt={`Cửa hàng ${store.name}`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                    onError={() => setNoPhoto(true)}
                  />
                </button>
              ) : (
                <div className="flex h-full flex-col items-center justify-center">
                  <div className="flex animate-float items-end justify-center gap-0">
                    <PhoneArt color="#7c3aed" className="-mr-6 h-44 -rotate-12 opacity-90 sm:h-56" />
                    <PhoneArt color="#38bdf8" className="relative z-10 h-60 drop-shadow-[0_0_30px_rgba(56,189,248,.5)] sm:h-72" />
                    <PhoneArt color="#a78bfa" className="-ml-6 h-44 rotate-12 opacity-90 sm:h-56" />
                  </div>
                  <p className="mt-4 px-6 text-center text-xs text-slate-400">
                    Thêm ảnh cửa hàng vào <code className="text-slate-200">public/images/store.jpg</code> để thay hình này
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <button
          onClick={() => scrollToId('products')}
          aria-label="Cuộn xuống phần sản phẩm"
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-400 transition hover:text-white"
        >
          Cuộn xuống
          <span className="flex h-10 w-6 justify-center rounded-full border border-white/40 pt-2">
            <motion.span
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-2 w-1 rounded-full bg-white"
            />
          </span>
        </button>
      </section>

      <AnimatePresence>
        {imageOpen && !noPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Ảnh cửa hàng ${store.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setImageOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setImageOpen(false)}
              aria-label="Đóng ảnh phóng to"
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 p-3 text-white transition hover:bg-white/15"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
            <motion.img
              src="/images/store.jpg"
              alt={`Cửa hàng ${store.name}`}
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
