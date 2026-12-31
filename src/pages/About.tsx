import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { Testimonials } from '../components/Testimonials'

const points = [
  { icon: '🌱', title: 'Seed to bottle', text: 'We work with trusted farms and press only clean, sorted seeds.' },
  { icon: '❄️', title: 'Cold-pressed', text: 'Low temperature pressing keeps natural aroma, flavour and nutrients.' },
  { icon: '🚫', title: 'Nothing added', text: 'No bleaching, deodorising, preservatives or chemical solvents.' },
  { icon: '🧴', title: 'Fresh batches', text: 'Small batches bottled in clean, food-grade packaging.' },
]

export default function About() {
  return (
    <>
      <section className="bg-forest-800 py-10 text-center text-white">
        <div className="container-page">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Our story</p>
          <h1 className="text-4xl font-bold sm:text-5xl">Why Choose Organic Hair Oil?</h1>
          <p className="mx-auto mt-4 max-w-2xl text-forest-100">Good hair oil starts with good seeds and a gentle process. 56 Organic Oil keeps both simple and honest.</p>
        </div>
      </section>
      <section className="container-page py-10">
        <SectionHeading title="How we make our oils" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-forest-100">
              <div className="text-4xl" aria-hidden="true">{p.icon}</div>
              <h3 className="mt-3 text-lg font-bold text-forest-800">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-forest-50 p-8">
            <h3 className="text-xl font-bold text-forest-800">Organic vs. refined</h3>
            <p className="mt-3 text-gray-700">Refined oils are often heated, bleached and treated with chemicals to last longer on the shelf. Cold-pressed hair oils keep more of their natural aroma and goodness, and they come to you fresh.</p>
          </div>
          <div className="rounded-2xl bg-forest-50 p-8">
            <h3 className="text-xl font-bold text-forest-800">Our promise</h3>
            <p className="mt-3 text-gray-700">If you are not happy with your oil, tell us. We will make it right. (Sample text: replace with your real brand story and policies.)</p>
          </div>
        </div>
        <div className="mt-10 text-center"><Link to="/shop" className="btn btn-gold">SHOP OUR OILS</Link></div>
      </section>
      <Testimonials />
    </>
  )
}
