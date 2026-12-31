import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { phones, type Phone } from '../data/phones'
import PhoneCard from './PhoneCard'
import PhoneModal from './PhoneModal'

export default function Products() {
  const brands = useMemo(() => ['Tất cả', 'Apple', 'Samsung', 'Xiaomi', 'Vivo', 'OPPO'], [])
  const [brand, setBrand] = useState('Tất cả')
  const [selected, setSelected] = useState<Phone | null>(null)
  const list = brand === 'Tất cả' ? phones : phones.filter((p) => p.brand === brand)

  return (
    <section id="products" className="relative flex min-h-screen items-center px-5 py-24 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Điện thoại đang bán</h2>
          <p className="mt-2 max-w-xl text-slate-300">Lọc theo hãng, bấm vào máy để xem nhanh thông số chi tiết.</p>

          <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Lọc theo hãng">
            {brands.map((b) => (
              <button
                key={b}
                role="tab"
                aria-selected={b === brand}
                onClick={() => setBrand(b)}
                className={`btn shrink-0 border px-5 py-2 ${
                  b === brand
                    ? 'border-transparent bg-gradient-to-r from-neon-violet to-neon-sky text-white shadow-[0_0_24px_-4px_rgba(124,58,237,.8)]'
                    : 'glass text-slate-200 hover:border-neon-sky/60 hover:text-white'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div key={brand} layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <PhoneCard key={p.id} phone={p} index={i} onQuickView={setSelected} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <PhoneModal phone={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
