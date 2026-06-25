import { Link } from 'react-router-dom'
import OrbitVisual from './OrbitVisual'

const trust = ['PhD-led team', 'Production-grade governance', 'University of Auckland roots']

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      {/* animated aurora blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-24 h-96 w-96 rounded-full bg-indigo-brand/40 blur-[120px] animate-float-slow" />
        <div className="absolute right-[-10%] top-10 h-[28rem] w-[28rem] rounded-full bg-sky/20 blur-[130px] animate-float-slow [animation-delay:-6s]" />
        <div className="absolute bottom-[-20%] left-1/3 h-96 w-96 rounded-full bg-gold/10 blur-[120px] animate-float-slow [animation-delay:-3s]" />
      </div>
      {/* dotted grid + fade */}
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-60" />

      <div className="container-x relative grid items-center gap-14 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        {/* left: copy */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Agent-native, from Aotearoa New Zealand
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Make your organisation{' '}
            <span className="text-gradient animate-gradient">agent-native</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Your people are already using AI to get ahead — one by one. We take it across the
            whole organisation: shared context, secure access, and the governance to let every
            agent do real work. Then we hand it over, so your team runs it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-grad">Book an AI Operations Audit</Link>
            <a href="/#agent-native" className="btn-outline">See the Blueprint →</a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
            {trust.map((t) => (
              <span key={t} className="inline-flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-sky" /> {t}
              </span>
            ))}
          </div>
        </div>

        {/* right: animated orbit */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <OrbitVisual />
        </div>
      </div>

      {/* bottom wave divider */}
      <div className="relative -mb-px">
        <svg viewBox="0 0 1440 80" className="h-12 w-full sm:h-16" preserveAspectRatio="none">
          <path fill="#f7f8fc" d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  )
}
