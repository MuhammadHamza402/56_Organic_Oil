import { testimonials } from '../data/products'
import { Rating } from './Rating'
import { SectionHeading } from './SectionHeading'

export function Testimonials() {
  return (
    <section className="bg-forest-50 py-16">
      <div className="container-page">
        <SectionHeading eyebrow="Customer stories" title="Loved by Families Across Pakistan" text="Sample reviews for demo purposes. Replace with real customer feedback." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-forest-100">
              <Rating value={t.rating} />
              <blockquote className="mt-3 text-sm text-gray-700">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-forest-800">{t.name} <span className="font-normal text-gray-500">· {t.city}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
