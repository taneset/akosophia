export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-gradient-to-br from-navy to-indigo-deep px-5 py-20 text-center text-white sm:py-24">
      <div className="container-x animate-fade-up">
        {eyebrow && (
          <p className="eyebrow mb-3 text-gold">{eyebrow}</p>
        )}
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{subtitle}</p>
        )}
        <div className="mx-auto mt-6 h-1 w-16 rounded bg-gradient-to-r from-gold to-sky" />
      </div>
    </section>
  )
}
