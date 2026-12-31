import { useId } from 'react'

/** Hình minh hoạ điện thoại bằng SVG (thay bằng ảnh thật sau này nếu cần). */
export default function PhoneArt({ color, className }: { color: string; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 400" className={className} role="img" aria-label="Hình minh hoạ điện thoại">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} />
          <stop offset="1" stopColor="#0b0b1f" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#0ea5e9" stopOpacity=".6" />
        </linearGradient>
      </defs>
      <rect x="20" y="10" width="160" height="380" rx="30" fill={`url(#${id}b)`} stroke="rgba(255,255,255,.4)" strokeWidth="2" />
      <rect x="30" y="22" width="140" height="356" rx="22" fill={`url(#${id}s)`} />
      <circle cx="100" cy="210" r="46" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1.5" />
      <circle cx="100" cy="210" r="22" fill="rgba(255,255,255,.12)" />
      <rect x="80" y="32" width="40" height="10" rx="5" fill="#05050f" />
    </svg>
  )
}
