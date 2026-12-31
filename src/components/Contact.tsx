import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Clock, Copy, MapPin, Phone } from 'lucide-react'
import { store, telHref } from '../data/store'

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    const number = store.hotline.replace(/\s/g, '')
    try {
      await navigator.clipboard.writeText(number)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = number
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative flex min-h-screen items-center px-5 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glass mx-auto w-full max-w-4xl rounded-3xl p-6 shadow-[0_0_80px_-20px_rgba(124,58,237,.6)] sm:p-10"
      >
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Liên hệ {store.name}</h2>
        <p className="mt-2 text-slate-300">Ghé cửa hàng, gọi hotline hoặc nhắn tin để được tư vấn chọn máy.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href={store.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn justify-start gap-3 rounded-2xl bg-[#1877f2] px-5 py-4 text-base text-white hover:animate-ring hover:shadow-[0_0_30px_rgba(24,119,242,.6)]"
          >
            <FacebookIcon className="h-6 w-6" /> Facebook cửa hàng
          </a>

          <div className="flex gap-2">
            <a
              href={telHref}
              className="btn flex-1 justify-start gap-3 rounded-2xl bg-gradient-to-r from-neon-violet to-neon-sky px-5 py-4 text-base text-white hover:animate-ring hover:shadow-[0_0_30px_rgba(124,58,237,.7)]"
            >
              <Phone className="h-6 w-6" aria-hidden /> {store.hotline}
            </a>
            <button
              onClick={copy}
              aria-label="Sao chép số điện thoại"
              className="btn glass min-w-[7.5rem] rounded-2xl px-4 text-white hover:border-neon-sky/70"
            >
              {copied ? <><Check className="h-4 w-4 text-emerald-300" aria-hidden /> Đã chép</> : <><Copy className="h-4 w-4" aria-hidden /> Sao chép</>}
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <MapPin className="h-5 w-5 text-neon-sky" aria-hidden />
            <h3 className="mt-2 font-semibold text-white">Địa chỉ</h3>
            <p className="mt-1 text-slate-200">{store.address}</p>
            <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-neon-sky underline-offset-4 hover:underline">
              Chỉ đường trên Google Maps
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <Clock className="h-5 w-5 text-neon-sky" aria-hidden />
            <h3 className="mt-2 font-semibold text-white">Giờ mở cửa</h3>
            <ul className="mt-1 space-y-1 text-slate-200">
              {store.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="font-medium text-white">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
