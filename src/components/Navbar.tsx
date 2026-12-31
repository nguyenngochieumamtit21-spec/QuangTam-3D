import { store } from '../data/store'
import { scrollToId } from '../lib/scroll'

const links = [
  ['home', 'Giới thiệu'],
  ['products', 'Sản phẩm'],
  ['contact', 'Liên hệ'],
] as const

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#0a0a14]/70 px-4 py-2.5 backdrop-blur-[12px] sm:px-6">
        <button onClick={() => scrollToId('home')} className="text-base font-bold tracking-tight text-neon sm:text-lg">
          {store.name}
        </button>
        <ul className="flex items-center gap-1 sm:gap-2">
          {links.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => scrollToId(id)}
                className="rounded-full px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-sky"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
