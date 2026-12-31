import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone as PhoneIcon, X } from 'lucide-react'
import type { Phone } from '../data/phones'
import { store, telHref } from '../data/store'
import { formatVND } from '../lib/format'
import { lockScroll } from '../lib/scroll'
import PhoneArt from './PhoneArt'
import Phone3D from './Phone3D'

const iphone12ProMaxColorMaterials = [
  'COLOUR_Black_Body',
  'COLOUR_Black_Backpanel',
  'COLOUR_Black_Antenna',
]

export default function PhoneModal({ phone, onClose }: { phone: Phone; onClose: () => void }) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)

  useEffect(() => {
    setSelectedColorIndex(0)
  }, [phone.id])

  useEffect(() => {
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const selectedColor = phone.colors[selectedColorIndex]
  const selectedImage = selectedColor.image ?? (!selectedColor.model3d ? phone.image : undefined)
  const selectedModel3d = selectedColor.model3d ?? (!selectedColor.image ? phone.model3d : undefined)
  const usesMaterialColor = phone.id === 'iphone-12-pro-max'
  const colorTint = selectedColorIndex > 0 || usesMaterialColor ? selectedColor.hex : undefined

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={phone.name}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25 }}
        className="glass relative grid max-h-[90vh] w-full max-w-3xl gap-6 overflow-y-auto rounded-3xl bg-[#0a0a23]/90 p-6 sm:grid-cols-[200px_1fr] sm:p-8"
      >
        <button
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-sky"
        >
          <X className="h-5 w-5" />
        </button>

        <div>
          <div className="flex items-center justify-center">
            {selectedImage ? (
              <img src={selectedImage} alt={phone.name} className="h-64 w-full object-contain sm:h-80" />
            ) : selectedModel3d ? (
              <Phone3D
                src={selectedModel3d}
                alt={phone.name}
                height="320px"
                colorTint={colorTint}
                colorableMaterialNames={usesMaterialColor ? iphone12ProMaxColorMaterials : undefined}
              />
            ) : (
              <PhoneArt color={selectedColor.hex} className="h-64 drop-shadow-[0_0_40px_rgba(124,58,237,.5)] sm:h-80" />
            )}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3" role="radiogroup" aria-label="Chọn màu">
            {phone.colors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                role="radio"
                aria-checked={index === selectedColorIndex}
                aria-label={color.name}
                onClick={() => setSelectedColorIndex(index)}
                style={{ backgroundColor: color.hex }}
                className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-[#0a0a23] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-sky ${index === selectedColorIndex ? 'ring-2 ring-white' : 'ring-1 ring-white/30'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-center text-sm text-slate-300">Màu: {selectedColor.name}</p>
        </div>

        <div>
          <p className="text-sm text-slate-300">{phone.brand} · {phone.storage}</p>
          <h3 className="pr-8 text-2xl font-bold text-white">{phone.name}</h3>
          <p className="mt-1 text-2xl font-bold text-neon">{formatVND(phone.price)}</p>

          <dl className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 text-sm">
            {phone.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[110px_1fr] gap-3 px-4 py-2.5">
                <dt className="text-slate-400">{s.label}</dt>
                <dd className="text-white">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={telHref} className="btn bg-gradient-to-r from-neon-violet to-neon-sky text-white hover:scale-105">
              <PhoneIcon className="h-4 w-4" aria-hidden /> Gọi tư vấn
            </a>
            <a href={store.facebook} target="_blank" rel="noopener noreferrer" className="btn border border-white/20 text-white hover:bg-white/10">
              Nhắn qua Facebook
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
