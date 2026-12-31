import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page py-12 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">404 error</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-[#123b2b] sm:text-[42px]">Page not found</h1>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#c88b2b]" aria-hidden="true" />
      <p className="mt-2 text-gray-600">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-gold mt-6">Back to home</Link>
    </div>
  )
}
