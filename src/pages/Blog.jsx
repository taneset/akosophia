import PageHero from '../components/PageHero'
import { posts } from '../data'

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Research & Insights"
        title="AI Insights & Research"
        subtitle="How AI is shaping the world — solving real-world problems by capturing patterns and driving innovation."
      />

      <section className="bg-[#f7f8fc] py-20">
        <div className="container-x max-w-3xl space-y-6">
          {posts.map((p) => (
            <article key={p.title} className="card p-8">
              <h3 className="text-2xl font-bold text-navy">
                <span className="mr-2">{p.emoji}</span>
                {p.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-indigo-brand">By {p.author}</p>
              <p className="mt-4 text-muted">{p.lead}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-6 !border-indigo-brand !text-indigo-brand hover:!bg-indigo-brand hover:!text-white"
              >
                📖 Read More
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
