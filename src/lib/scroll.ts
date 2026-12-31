import type Lenis from 'lenis'

let instance: Lenis | null = null
export const setLenis = (l: Lenis | null) => { instance = l }

export function scrollToId(id: string) {
  if (instance) instance.scrollTo(`#${id}`)
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/** Khoá/mở cuộn trang (dùng cho modal). */
export function lockScroll(lock: boolean) {
  if (lock) instance?.stop()
  else instance?.start()
  document.documentElement.style.overflow = lock ? 'hidden' : ''
}
