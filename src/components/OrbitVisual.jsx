// A self-contained, animated "agent network" — a central hub (the org)
// with agents orbiting on rings. Pure CSS, no images.
const inner = ['bi-robot', 'bi-shield-lock', 'bi-plug', 'bi-stars']
const outer = ['bi-diagram-3', 'bi-cpu', 'bi-graph-up-arrow', 'bi-people', 'bi-gear', 'bi-cloud-check']

function Node({ icon, size = 'h-11 w-11', spin }) {
  return (
    <div
      className={`absolute left-1/2 top-1/2 ${size} -translate-x-1/2 -translate-y-1/2
        flex items-center justify-center rounded-2xl border border-white/15
        bg-white/10 text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md`}
    >
      <i className={`bi ${icon} ${spin} text-lg`} />
    </div>
  )
}

export default function OrbitVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md select-none">
      {/* glow */}
      <div className="absolute inset-0 rounded-full bg-indigo-soft/30 blur-3xl" />

      {/* rings */}
      <div className="absolute inset-[12%] rounded-full border border-white/10" />
      <div className="absolute inset-[28%] rounded-full border border-white/10" />

      {/* outer ring with orbiting nodes */}
      <div className="absolute inset-[12%] animate-spin-slow">
        {outer.map((icon, idx) => {
          const angle = (idx / outer.length) * 2 * Math.PI
          const r = 50 // percent radius within ring box
          const x = 50 + r * Math.cos(angle)
          const y = 50 + r * Math.sin(angle)
          return (
            <div key={icon} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
              <Node icon={icon} size="h-10 w-10" spin="animate-spin-rev" />
            </div>
          )
        })}
      </div>

      {/* inner ring with orbiting nodes (counter-rotating) */}
      <div className="absolute inset-[28%] animate-spin-rev">
        {inner.map((icon, idx) => {
          const angle = (idx / inner.length) * 2 * Math.PI + 0.5
          const r = 50
          const x = 50 + r * Math.cos(angle)
          const y = 50 + r * Math.sin(angle)
          return (
            <div key={icon} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
              <Node icon={icon} size="h-11 w-11" spin="animate-spin-slow" />
            </div>
          )
        })}
      </div>

      {/* center hub = the organisation */}
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 animate-float items-center justify-center rounded-3xl border border-white/20 bg-gradient-to-br from-indigo-brand to-indigo-deep shadow-[0_20px_60px_rgba(75,0,130,0.6)]">
        <img src="/img/logot.png" alt="AkoSophia" className="h-12 w-auto" />
      </div>
    </div>
  )
}
