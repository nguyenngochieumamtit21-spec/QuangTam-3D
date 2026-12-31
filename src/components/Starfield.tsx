import { useEffect, useRef } from 'react'

interface Star { x: number; y: number; z: number; r: number; p: number; s: number }

/** Canvas starfield: sao lấp lánh + parallax theo vị trí cuộn (sao xa di chuyển chậm hơn). */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, scrollY = window.scrollY
    let stars: Star[] = []

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(280, (w * h) / 6500))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, z: Math.random(),
        r: 0.5 + Math.random() * 1.1, p: Math.random() * Math.PI * 2, s: 0.6 + Math.random() * 1.6,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const st of stars) {
        const depth = 0.04 + st.z * 0.3
        let y = (st.y - scrollY * depth) % h
        if (y < 0) y += h
        const twinkle = reduce ? 1 : 0.55 + 0.45 * Math.sin((t / 1000) * st.s + st.p)
        ctx.globalAlpha = twinkle * (0.35 + st.z * 0.65)
        ctx.fillStyle = st.z > 0.85 ? '#bae6fd' : st.z > 0.7 ? '#ddd6fe' : '#ffffff'
        ctx.beginPath()
        ctx.arc(st.x, y, st.r * (0.6 + st.z * 0.8), 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onScroll = () => {
      scrollY = window.scrollY
      if (reduce) draw(0)
    }

    resize()
    draw(0)
    if (!reduce) raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0" />
}
