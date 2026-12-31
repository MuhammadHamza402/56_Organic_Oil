const stats = [
  { v: '100%', l: 'Natural ingredients' },
  { v: '4', l: 'Hair oil products' },
  { v: '4.8', l: 'Average rating' },
  { v: '98%', l: 'Happy customers' },
]

export function Stats() {
  return (
    <section className="bg-forest-800 py-12 text-white">
      <div className="container-page grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l}>
            <p className="font-display text-4xl font-bold text-gold-400">{s.v}</p>
            <p className="mt-1 text-sm text-forest-100">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
