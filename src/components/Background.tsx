import { motion, useScroll, useTransform } from 'framer-motion'
import Starfield from './Starfield'

/** Nền vũ trụ cố định: gradient + nebula mờ + quỹ đạo hành tinh + starfield. */
export default function Background() {
  const { scrollYProgress } = useScroll()
  const up = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const down = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-space-900 via-[#06061a] to-space-800">
      <motion.div style={{ y: up }} className="absolute -left-40 top-[8%] h-[34rem] w-[34rem] rounded-full bg-neon-violet/25 blur-[120px]" />
      <motion.div style={{ y: down }} className="absolute -right-40 top-[48%] h-[30rem] w-[30rem] rounded-full bg-neon-sky/15 blur-[120px]" />
      <motion.div style={{ y: up }} className="absolute -right-[22rem] top-[6%] hidden md:block">
        <div className="relative h-[44rem] w-[44rem] animate-spin-slow rounded-full border border-white/10">
          <span className="absolute left-1/2 -top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-neon-sky to-neon-violet shadow-[0_0_24px_#38bdf8]" />
        </div>
      </motion.div>
      <Starfield />
    </div>
  )
}
