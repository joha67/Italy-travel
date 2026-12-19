import { ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SmartImage from './SmartImage'

export default function SouvenirCard({ souvenir }) {
  const { t } = useTranslation()
  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-italy-sand/70 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="relative h-44 overflow-hidden bg-italy-beige">
        <SmartImage
          src={souvenir.image}
          alt={souvenir.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/92 text-italy-ink text-xs font-bold shadow-sm">
          <ShoppingBag className="w-3.5 h-3.5 text-italy-green" />
          {souvenir.priceRange}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-italy-ink mb-1.5">
          {souvenir.name}
        </h3>
        <p className="text-sm text-italy-muted leading-relaxed mb-3 flex-1">
          {souvenir.description}
        </p>
        {souvenir.whereToBuy && (
          <p className="text-xs text-italy-green font-medium pt-3 border-t border-italy-sand/60">
            {t('cards.whereToLook')}{' '}
            <span className="text-italy-ink/80 font-normal">{souvenir.whereToBuy}</span>
          </p>
        )}
      </div>
    </article>
  )
}
