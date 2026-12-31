import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageProvider'

// Hero banner. Replace the gradient/bottles with a photo by setting a background-image if you like.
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
        <div className="mx-auto flex h-[360px] w-full max-w-md items-end justify-center gap-3 rounded-[34px] bg-[radial-gradient(circle_at_50%_35%,#efd29a_0,#9db68d_42%,#315d45_78%,#123b2b)] px-8 pb-7 shadow-[0_30px_70px_rgba(11,36,36,.33)]" role="img" aria-label="Hair oil bottle visual">
          <div className="relative h-[220px] w-[92px] rounded-[18px_18px_30px_30px] border-[8px] border-[#f5ead2] bg-[#d7a440] shadow-[0_22px_35px_rgba(0,0,0,.27)] before:absolute before:left-1/2 before:top-[45%] before:w-[72px] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[#faf6e9] before:px-2 before:py-[18px] before:text-center before:text-[9px] before:font-bold before:tracking-[.08em] before:text-forest-800 before:content-['HB_ORGANIC']" />
          <div className="relative h-[250px] w-[92px] rounded-[18px_18px_30px_30px] border-[8px] border-[#f5ead2] bg-[#8fb8a0] shadow-[0_22px_35px_rgba(0,0,0,.27)] before:absolute before:left-1/2 before:top-[45%] before:w-[72px] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[#faf6e9] before:px-2 before:py-[18px] before:text-center before:text-[9px] before:font-bold before:tracking-[.08em] before:text-forest-800 before:content-['HB_ORGANIC']" />
          <div className="relative h-[190px] w-[92px] rounded-[18px_18px_30px_30px] border-[8px] border-[#f5ead2] bg-[#3b2a1a] shadow-[0_22px_35px_rgba(0,0,0,.27)] before:absolute before:left-1/2 before:top-[45%] before:w-[72px] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[#faf6e9] before:px-2 before:py-[18px] before:text-center before:text-[9px] before:font-bold before:tracking-[.08em] before:text-forest-800 before:content-['HB_ORGANIC']" />
        </div>
      </div>
    </section>
  )
}
