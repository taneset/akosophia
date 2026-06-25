import { Link } from 'react-router-dom'
import { nav } from '../data'

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="container-x grid gap-8 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <img src="/img/logot.png" alt="AkoSophia" className="h-8 w-auto" />
            <span className="text-lg font-extrabold">AkoSophia</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Learning through wisdom. We help organisations go agent-native — based in
            Aotearoa, New Zealand.
          </p>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
            Explore
          </h5>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
            Get in touch
          </h5>
          <Link to="/contact" className="btn-gold !px-5 !py-2.5 text-sm">
            Start a conversation
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © 2026 AkoSophia. All rights reserved.
      </div>
    </footer>
  )
}
