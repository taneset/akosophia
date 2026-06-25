import { useState, useEffect, useRef } from 'react'

const NORMAL =
  "AkoSophia combines 'Ako', meaning learning in Māori, with 'Sophia', meaning wisdom in Greek. We are based in Aotearoa (New Zealand). Our vision can be summarised as "
const STYLED = 'Learning through wisdom.'

export default function Typewriter() {
  const [n, setN] = useState(0)
  const [s, setS] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)

  // start when scrolled into view
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (n < NORMAL.length) {
      const t = setTimeout(() => setN(n + 1), 35)
      return () => clearTimeout(t)
    }
    if (s < STYLED.length) {
      const t = setTimeout(() => setS(s + 1), 45)
      return () => clearTimeout(t)
    }
  }, [started, n, s])

  return (
    <p ref={ref} className="mx-auto max-w-2xl text-lg leading-relaxed text-white/85">
      {NORMAL.slice(0, n)}
      <span className="font-extrabold text-gold">{STYLED.slice(0, s)}</span>
    </p>
  )
}
