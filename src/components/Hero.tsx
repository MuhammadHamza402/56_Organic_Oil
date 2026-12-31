import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageProvider'

// Hero banner.
export function Hero() {
  const { t } = useLanguage()
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_25%,#6f9b78_0,#315d45_28%,#123b2b_68%)] text-white">
      <div className="container-page grid items-center gap-10 py-10 md:grid-cols-[1.1fr_.9fr] md:py-14">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{t('coldPressed')}</p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-[62px]">
            {t('heroTitle')}, <span className="text-gold-400">{t('heroAccent')}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-forest-100">
            {t('heroText')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/#products" className="btn btn-gold">{t('shopHair')}</Link>
            <Link to="/#why" className="btn border border-white/60 text-white hover:bg-white/10">{t('whyOrganic')}</Link>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-forest-100">
            <li>✔ {t('natural')}</li><li>✔ {t('noPreservatives')}</li><li>✔ {t('freeDelivery')}</li>
          </ul>
        </div>
        <img src="/56-organic-oil-pure-hair-care.png" alt="56 Organic Oil Pure & Natural Hair Oil" className="mx-auto h-auto w-full max-w-md rounded-[34px] object-cover shadow-[0_30px_70px_rgba(11,36,36,.33)]" />
      </div>
    </section>
  )
}
