// Calm "agent network", the org logo at the centre with a few dots
// orbiting on slow concentric rings. Minimal and elegant, no busy icons.
const rings = [
  { inset: 'inset-[10%]', spin: 'animate-spin-slow', dots: 3, color: 'bg-indigo-soft' },
  { inset: 'inset-[26%]', spin: 'animate-spin-rev', dots: 2, color: 'bg-gold' },
]

export default function OrbitVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md select-none">
      {/* soft glow */}
      <div className="absolute inset-[15%] rounded-full bg-indigo-brand/25 blur-3xl" />

      {/* concentric rings + orbiting dots */}
      {rings.map((ring, ri) => (
        <div key={ri} className={`absolute ${ring.inset} rounded-full border border-white/10`}>
          <div className={`absolute inset-0 ${ring.spin}`}>
            {Array.from({ length: ring.dots }).map((_, di) => {
              const angle = (di / ring.dots) * 2 * Math.PI
              const x = 50 + 50 * Math.cos(angle)
              const y = 50 + 50 * Math.sin(angle)
              return (
                <span
                  key={di}
                  className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${ring.color} shadow-[0_0_16px_rgba(217,152,115,0.8)]`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              )
            })}
          </div>
        </div>
      ))}

      {/* centre hub = the organisation */}
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 animate-float items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-indigo-brand to-indigo-deep shadow-[0_24px_70px_-12px_rgba(176,92,56,0.7)]">
        <img src="/img/logot.png" alt="AkoSophia" className="h-16 w-auto" />
      </div>
    </div>
  )
}
