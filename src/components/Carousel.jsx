import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { slides } from '../data'

export default function Carousel() {
  const [i, setI] = useState(0)
  const go = useCallback((n) => setI((n + slides.length) % slides.length), [])

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative h-[560px] w-full overflow-hidden sm:h-[640px] lg:h-[720px]">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000
            ${idx === i ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url('${s.img}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy-deep/45 to-navy-deep/10" />
        </div>
      ))}

      <div className="container-x relative flex h-full items-center">
        <div key={i} className="max-w-2xl animate-fade-up text-white">
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {slides[i].title}
          </h2>
          <p className="mt-4 text-lg text-white/85 sm:text-xl">{slides[i].text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/#services" className="btn-gold">Explore Our Approach</a>
            <Link to="/contact" className="btn-indigo">Start Your Project</Link>
          </div>
        </div>
      </div>

      {/* arrows */}
      <button
        onClick={() => go(i - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/25"
        aria-label="Previous slide"
      >
        <i className="bi bi-chevron-left text-xl" />
      </button>
      <button
        onClick={() => go(i + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition hover:bg-white/25"
        aria-label="Next slide"
      >
        <i className="bi bi-chevron-right text-xl" />
      </button>

      {/* dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => go(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === i ? 'w-7 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
