import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { brand } from '../config/brand'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <a
        href={`https://wa.me/${brand.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25d366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:scale-105"
      >
        WhatsApp
      </a>
    </div>
  )
}
