import { useState, type FormEvent } from 'react'
import { brand } from '../config/brand'
import { useLanguage } from '../context/LanguageProvider'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const { t } = useLanguage()

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <div className="min-h-[calc(100vh-78px)] bg-[linear-gradient(135deg,#f8f5ed,#f1eee5)] py-6 sm:py-8">
      <div className="container-page">
        <div className="mx-auto mb-5 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">{t('contactEyebrow')}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-[#123b2b] sm:text-5xl">{t('contactPageTitle')} <span className="text-[#c88b2b]">56 Organic</span></h1>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-[#c88b2b]" aria-hidden="true" />
          <p className="mt-3 leading-6 text-gray-600">{t('contactText')}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-[2rem] bg-[linear-gradient(145deg,#123b2b,#285d43)] p-9 text-forest-100 shadow-[0_24px_55px_rgba(18,59,43,.25)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f0bd61]">{t('contactEyebrow')}</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white">{t('contactTitle')}</h2>
            <div className="mt-5 space-y-3 leading-7">
              <p className="flex items-center gap-3"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#f0bd61]" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.37 2.3.57 3.5.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.57 3.5a1 1 0 0 1-.24 1z"/></svg><span>{t('mobile')}: {brand.phone}</span></p>
              <p className="flex items-center gap-3"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#f0bd61]" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.2A8.5 8.5 0 1 1 20 11.5zm-4.8-.9c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.2 0-.3 0-.5l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.2-.5 1.4-.9.2-.5.2-.9.1-1-.1-.1-.3-.2-.5-.3z"/></svg><span>{t('whatsapp')}: +{brand.whatsapp}</span></p>
              <p className="flex items-center gap-3"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#f0bd61]" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z"/></svg><span>{brand.email}</span></p>
              <p className="flex items-center gap-3"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#f0bd61]" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg><span>{brand.address}</span></p>
              <p className="flex items-center gap-3"><svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#f0bd61]" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.3 2-1 1.6-4.3-2.6V6h2z"/></svg><span>{brand.hours}</span></p>
            </div>
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="mt-6 block rounded-full bg-[#25d366] px-5 py-3 text-center font-bold text-white transition hover:-translate-y-1">{t('chatWhatsApp')}</a>
          </aside>
          <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-8 shadow-[0_18px_45px_rgba(18,59,43,.10)] ring-1 ring-forest-100">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">{t('name')}<input required name="name" placeholder={t('name')} className="input mt-1" autoComplete="name" /></label>
              <label className="text-sm font-medium">{t('phone')}<input name="phone" type="tel" placeholder={t('phone')} className="input mt-1" autoComplete="tel" /></label>
            </div>
            <label className="mt-4 block text-sm font-medium">{t('email')}<input required type="email" name="email" placeholder={t('email')} className="input mt-1" autoComplete="email" /></label>
            <label className="mt-4 block text-sm font-medium">{t('message')}<textarea required name="message" rows={5} placeholder={t('message')} className="input mt-1" /></label>
            <button type="submit" className="mt-5 rounded-full bg-[#123b2b] px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#285d43]">{t('send')}</button>
            {sent && <p role="status" className="mt-4 rounded-lg bg-forest-50 p-3 text-sm font-medium text-forest-800">{t('thankYou')}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}
