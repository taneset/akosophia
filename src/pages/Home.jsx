import { Link } from 'react-router-dom'
import Carousel from '../components/Carousel'
import Typewriter from '../components/Typewriter'
import { pillars, blueprint, sectors, services, projects } from '../data'

export default function Home() {
  return (
    <>
      <Carousel />

      {/* Welcome */}
      <section className="bg-[#f4f4ff] py-20">
        <div className="container-x text-center">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Welcome to AkoSophia</h2>
          <div className="title-accent" />
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-navy/80">
            We specialise in deploying AI in production, ensuring data privacy, and integrating
            AI solutions tailored to your business workflows. Our mission is to make AI
            accessible, reliable, and impactful.
          </p>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title}>
                <i className={`bi ${p.icon} text-4xl text-indigo-brand`} />
                <h5 className="mt-4 text-lg font-bold uppercase tracking-wide text-indigo-brand">
                  {p.title}
                </h5>
                <p className="mt-2 text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is AkoSophia */}
      <section className="bg-navy py-20 text-center text-white">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            What is <span className="text-gold">AkoSophia</span>?
          </h2>
          <img src="/img/logo.png" alt="AkoSophia" className="mx-auto my-7 w-40 max-w-[50%]" />
          <Typewriter />
        </div>
      </section>

      {/* ===== AGENT-NATIVE BLUEPRINT ===== */}
      <div id="agent-native" />

      {/* 1. Problem */}
      <section className="bg-[#f7f8fc] py-24">
        <div className="container-x max-w-3xl text-center">
          <p className="eyebrow mb-3 text-indigo-brand">The Agent-Native Blueprint</p>
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Personal AI wins stay personal
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Your people already reach for AI on their own, and they are getting quicker at their
            own work. But what they learn lives in their heads, the way they connect to systems
            is improvised, and none of it compounds for the team. Productivity stays capped at
            one person at a time — while ungoverned, shadow usage quietly grows alongside it.
          </p>
        </div>
      </section>

      {/* 2. Three things together */}
      <section className="py-24">
        <div className="container-x text-center">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Three things have to work together
          </h2>
          <div className="title-accent" />
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Not a clever prompt here and a private workaround there — context, access, and
            guardrails, for everyone.
          </p>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
            {blueprint.map((b) => (
              <div key={b.title} className="card p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-brand to-indigo-deep text-2xl text-white">
                  <i className={`bi ${b.icon}`} />
                </div>
                <h5 className="text-lg font-bold text-navy">{b.title}</h5>
                <p className="mt-2 text-[0.97rem] text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Governance enables autonomy */}
      <section className="bg-gradient-to-br from-navy to-indigo-deep py-24 text-center text-white">
        <div className="container-x">
          <p className="eyebrow mb-4 text-gold">Governance is what makes autonomy safe</p>
          <p className="mx-auto max-w-3xl text-2xl font-semibold leading-snug sm:text-[1.6rem]">
            Once your agents share the same context and have secure, governed access to your
            systems, you can give them far more autonomy — without lying awake about what might
            go wrong.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-white/75">
            The guardrails are what make autonomy safe; the autonomy is where the productivity
            comes from. It is the same discipline we have applied to keeping AI in production in
            demanding, research-grade environments — rooted in our work at the University of
            Auckland.
          </p>
        </div>
      </section>

      {/* 4. Built to hand over */}
      <section className="py-24 text-center">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Built to hand over, so your team owns it
          </h2>
          <div className="title-accent" />
          <p className="mx-auto max-w-2xl text-lg text-muted">
            We bring the discipline of running AI in production to your governance, your context,
            and your security model — then transfer the capability so your team runs the practice
            after we step back. The Blueprint is designed for regulated, high-stakes sectors:
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {sectors.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold text-navy transition-all hover:border-indigo-brand hover:bg-indigo-brand hover:text-white"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="bg-gradient-to-br from-indigo-brand to-indigo-deep py-24 text-center text-white">
        <div className="container-x">
          <p className="eyebrow mb-2 text-gold">Talk to us about going agent-native</p>
          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold sm:text-4xl">
            Hand the grind to agents — give your people back the work worth doing
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            Book a 30-minute call about where your people use AI today and where it could go.
            You will leave with a clear next step.
          </p>
          <Link to="/contact" className="btn-gold mt-8">Get in Touch →</Link>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#f7f8fc] py-24">
        <div className="container-x text-center">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Our Services</h2>
          <div className="title-accent" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="card p-8 text-center">
                <i className={`bi ${s.icon} text-4xl text-indigo-brand`} />
                <h5 className="mt-4 text-lg font-bold text-navy">{s.title}</h5>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24">
        <div className="container-x text-center">
          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">Our Projects</h2>
          <div className="title-accent" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl p-7 text-left text-white shadow-soft"
                style={{ backgroundImage: `url('${p.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 to-navy-deep/10 transition-opacity group-hover:from-navy-deep/95" />
                <div className="relative">
                  <h4 className="text-2xl font-extrabold">{p.name}</h4>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-brand transition group-hover:bg-gold group-hover:text-navy">
                    Explore Project <i className="bi bi-arrow-right" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
