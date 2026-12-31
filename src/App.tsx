import { useEffect } from 'react'
import Lenis from 'lenis'
import { setLenis } from './lib/scroll'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Contact from './components/Contact'
import { store } from './data/store'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    setLenis(lenis)
    let id = 0
    const loop = (t: number) => {
      lenis.raf(t)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <>
      <Background />
      <Navbar />
      <main className="relative">
        <Hero />
        <Products />
        <Contact />
      </main>
      <footer className="relative border-t border-white/10 px-5 py-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {store.name}. Giá và thông số mang tính tham khảo, vui lòng liên hệ cửa hàng để xác nhận.
      </footer>
    </>
  )
}
