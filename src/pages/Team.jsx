import PageHero from '../components/PageHero'
import { team } from '../data'

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="Meet Our Team"
        subtitle="A rare blend of PhD-level research and real-world AI delivery — the combination that sets us apart."
      />

      <section className="bg-[#f7f8fc] py-20">
        <div className="container-x grid max-w-4xl gap-8 md:grid-cols-2">
          {team.map((m) => (
            <div key={m.name} className="card flex flex-col items-center p-8 text-center">
              <img
                src={m.img}
                alt={m.name}
                className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-lift"
              />
              <h5 className="mt-5 text-xl font-bold text-navy">{m.name}</h5>
              <p className="mt-1 font-semibold uppercase tracking-wide text-indigo-brand">
                {m.role}
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
