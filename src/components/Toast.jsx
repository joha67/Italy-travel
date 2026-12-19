import { CheckCircle2, Info, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePlanner } from '../context/PlannerContext'

export default function Toast() {
  const { t } = useTranslation()
  const { toast, dismissToast } = usePlanner()
  if (!toast) return null

  return (
    <div className="fixed bottom-5 right-5 z-[100] animate-fade-up no-print">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border max-w-sm ${
          toast.tone === 'success'
            ? 'bg-italy-green text-white border-italy-green-dark'
            : 'bg-italy-ink text-white border-black'
        }`}
      >
        {toast.tone === 'success' ? (
          <CheckCircle2 className="w-5 h-5 shrink-0 text-[#E7DCC8]" />
        ) : (
          <Info className="w-5 h-5 shrink-0 text-[#E7DCC8]" />
        )}
        <p className="text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          aria-label={t('toast.closeAria')}
          className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
