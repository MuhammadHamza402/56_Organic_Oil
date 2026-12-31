import { Banknote, FlaskConical, Leaf, Truck } from 'lucide-react'
import { useLanguage } from '../context/LanguageProvider'

export function TrustStrip() {
  const { t } = useLanguage()
  const items = [
    { Icon: Leaf, title: t('trustNatural'), text: t('trustNaturalText') },
    { Icon: Banknote, title: t('cod'), text: t('codText') },
    { Icon: Truck, title: t('fastDelivery'), text: t('fastDeliveryText') },
    { Icon: FlaskConical, title: t('labChecked'), text: t('labCheckedText') },
  ]
  return (
    <section className="border-y border-forest-100 bg-white">
      <div className="container-page grid grid-cols-2 gap-4 py-5 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="flex items-center gap-3 border-r border-[#e8ece5] px-3 last:border-0">
            <i.Icon className="h-8 w-8 shrink-0 text-[#123b2b]" strokeWidth={1.8} aria-hidden="true" />
            <div>
              <p className="font-semibold text-forest-800">{i.title}</p>
              <p className="text-sm text-gray-500">{i.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
