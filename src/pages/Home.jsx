import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Typewriter from '../components/Typewriter'
import { pillars, blueprint, sectors, auditDeliverables, services, projects } from '../data'

export default function Home() {
  return (
    <>
      <Hero />

      {/* Welcome */}
      <section className="bg-[#f7f8fc] py-20">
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

      {/* 4b. How we start — AI Operations Audit */}
      <section className="bg-[#f7f8fc] py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-3 text-indigo-brand">How we work</p>
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              We don't start with tools — we start with how your work actually moves
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              No demos. No buzzwords. No "AI ideas" chasing a problem. We begin by understanding
              how work really flows through your business — so we know exactly where agents
              belong before a single one is deployed.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
            <div className="bg-gradient-to-br from-navy to-indigo-deep p-8 text-center text-white sm:p-10">
              <p className="eyebrow mb-2 text-gold">The entry point</p>
              <h3 className="text-2xl font-extrabold sm:text-3xl">An AI Operations Audit</h3>
              <p className="mx-auto mt-3 max-w-xl text-white/80">
                For leaders running multi-team organisations where scaling has started to feel
                heavier instead of easier. A focused, paid engagement that turns scattered AI use
                into a plan.
              </p>
            </div>

            <div className="grid gap-px bg-line sm:grid-cols-3">
              {auditDeliverables.map((d) => (
                <div key={d.title} className="bg-white p-7 text-center">
                  <i className={`bi ${d.icon} text-3xl text-indigo-brand`} />
                  <h5 className="mt-3 text-lg font-bold text-navy">{d.title}</h5>
                  <p className="mt-2 text-sm text-muted">{d.text}</p>
                </div>
              ))}
            </div>

            <div className="p-8 text-center">
              <Link to="/contact" className="btn-indigo">Book Your Audit</Link>
            </div>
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
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Production AI products we have designed, built, and shipped.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-8 text-left shadow-soft transition-all hover:-translate-y-2 hover:shadow-lift"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-brand/5 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-brand to-indigo-deep text-2xl font-extrabold text-white">
                    {p.name[0]}
                  </div>
                  <h4 className="mt-5 text-2xl font-extrabold text-navy">{p.name}</h4>
                  <p className="mt-1 text-sm text-muted">{p.url.replace('https://www.', '')}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-indigo-brand transition-all group-hover:gap-3">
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
