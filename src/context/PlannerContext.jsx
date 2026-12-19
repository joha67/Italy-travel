import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import i18n from '../i18n'

const STORAGE_KEY = 'discover-italy-planner-v1'

const DEFAULT_PLANNER_STATE = {
  citySlug: 'rome',
  startDate: '2027-05-15',
  days: 4,
  travelers: 2,
  budgetTier: 'standard',
  items: [],
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PLANNER_STATE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_PLANNER_STATE,
      ...parsed,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    }
  } catch {
    return DEFAULT_PLANNER_STATE
  }
}

const PlannerContext = createContext(null)

export function PlannerProvider({ children }) {
  const [planner, setPlanner] = useState(loadInitialState)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(planner))
    } catch {
      // Ignore storage quota errors
    }
  }, [planner])

  const showToast = useCallback((message, tone = 'success') => {
    const id = Date.now()
    setToast({ id, message, tone })
    setTimeout(() => {
      setToast((curr) => (curr && curr.id === id ? null : curr))
    }, 3200)
  }, [])

  const updateSettings = useCallback((patch) => {
    setPlanner((prev) => {
      const nextDays = patch.days !== undefined ? Math.max(1, Math.min(14, Number(patch.days) || 1)) : prev.days
      const nextItems =
        patch.days !== undefined
          ? prev.items.map((item) => (item.day > nextDays ? { ...item, day: nextDays } : item))
          : prev.items
      return {
        ...prev,
        ...patch,
        days: nextDays,
        items: nextItems,
      }
    })
  }, [])

  const addItem = useCallback(
    (item, targetDay) => {
      setPlanner((prev) => {
        const duplicate = prev.items.find(
          (existing) => existing.sourceId && item.sourceId && existing.sourceId === item.sourceId
        )
        if (duplicate) {
          showToast(i18n.t('toast.alreadyAdded', { title: item.title, day: duplicate.day }), 'info')
          return prev
        }
        const day = targetDay
          ? Math.min(Math.max(1, targetDay), prev.days)
          : Math.min(Math.floor(prev.items.length / 3) + 1, prev.days)
        const newItem = {
          id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          sourceId: item.sourceId || null,
          day,
          type: item.type || 'attraction',
          citySlug: item.citySlug || prev.citySlug,
          cityName: item.cityName || '',
          title: item.title,
          subtitle: item.subtitle || '',
          priceEstimate: Number(item.priceEstimate) || 0,
          duration: item.duration || '',
          image: item.image || '',
          notes: item.notes || '',
        }
        showToast(i18n.t('toast.added', { title: item.title, day }), 'success')
        return {
          ...prev,
          citySlug: item.citySlug || prev.citySlug,
          items: [...prev.items, newItem],
        }
      })
    },
    [showToast]
  )

  const removeItem = useCallback(
    (id) => {
      setPlanner((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      }))
      showToast(i18n.t('toast.removed'), 'info')
    },
    [showToast]
  )

  const moveItemToDay = useCallback((id, day) => {
    setPlanner((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, day: Math.min(Math.max(1, day), prev.days) } : item
      ),
    }))
  }, [])

  const updateItemNotes = useCallback((id, notes) => {
    setPlanner((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, notes } : item)),
    }))
  }, [])

  const replaceItems = useCallback(
    (items, meta = {}) => {
      setPlanner((prev) => ({
        ...prev,
        ...meta,
        items,
      }))
      showToast(i18n.t('toast.generated'), 'success')
    },
    [showToast]
  )

  const clearItems = useCallback(() => {
    setPlanner((prev) => ({ ...prev, items: [] }))
    showToast(i18n.t('toast.cleared'), 'info')
  }, [showToast])

  const hasItem = useCallback(
    (sourceId) => planner.items.some((item) => item.sourceId === sourceId),
    [planner.items]
  )

  return (
    <PlannerContext.Provider
      value={{
        planner,
        updateSettings,
        addItem,
        removeItem,
        moveItemToDay,
        updateItemNotes,
        replaceItems,
        clearItems,
        hasItem,
        showToast,
        toast,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </PlannerContext.Provider>
  )
}

export function usePlanner() {
  const ctx = useContext(PlannerContext)
  if (!ctx) throw new Error('usePlanner must be used inside PlannerProvider')
  return ctx
}
