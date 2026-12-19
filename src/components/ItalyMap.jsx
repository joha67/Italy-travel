import L from 'leaflet'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { getLocalizedCities } from '../utils/localize'

const GRAND_TOUR_ROUTE = [
  'turin',
  'milan',
  'verona',
  'venice',
  'bologna',
  'florence',
  'pisa',
  'rome',
  'naples',
  'amalfi',
]

export default function ItalyMap({
  cities = null,
  height = '520px',
  activeSlug = null,
  showRoute = false,
  onSelectCity = null,
  zoom = 6,
  center = [42.65, 12.2],
}) {
  const { t, i18n } = useTranslation()
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const markersLayerRef = useRef(null)
  const routeLayerRef = useRef(null)
  const navigate = useNavigate()

  const displayCities = cities || getLocalizedCities(i18n.language)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
      maxZoom: 18,
    }).addTo(map)

    markersLayerRef.current = L.layerGroup().addTo(map)
    routeLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const markersLayer = markersLayerRef.current
    const routeLayer = routeLayerRef.current
    if (!map || !markersLayer || !routeLayer) return

    markersLayer.clearLayers()
    routeLayer.clearLayers()

    if (showRoute) {
      const coords = GRAND_TOUR_ROUTE.map((slug) => displayCities.find((c) => c.slug === slug))
        .filter(Boolean)
        .map((c) => c.coordinates)
      if (coords.length >= 2) {
        L.polyline(coords, {
          color: '#B9382C',
          weight: 2.5,
          dashArray: '6 8',
          opacity: 0.75,
        }).addTo(routeLayer)
      }
    }

    const openGuideLabel = t('common.openGuide')

    displayCities.forEach((city, idx) => {
      const isActive = city.slug === activeSlug
      const icon = L.divIcon({
        className: 'italy-custom-marker',
        html: `<div class="italy-marker-pin ${isActive ? 'is-active' : ''}" style="width:${
          isActive ? 34 : 28
        }px;height:${isActive ? 34 : 28}px;" title="${city.name}">${
          isActive ? '★' : idx + 1
        }</div>`,
        iconSize: [isActive ? 34 : 28, isActive ? 34 : 28],
        iconAnchor: [isActive ? 17 : 14, isActive ? 17 : 14],
        popupAnchor: [0, -16],
      })

      const marker = L.marker(city.coordinates, { icon }).addTo(markersLayer)

      marker.bindTooltip(city.name, {
        direction: 'top',
        offset: [0, -14],
        className: 'font-sans text-xs font-semibold',
      })

      const popupContainer = document.createElement('div')
      popupContainer.innerHTML = `
        <div style="overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;">
          <div style="position:relative;height:125px;background:#F6F0E5;">
            <img src="${city.heroImage}" alt="${city.name}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block;" />
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.65),transparent);"></div>
            <span style="position:absolute;bottom:8px;left:12px;color:#fff;font-family:'Playfair Display',serif;font-size:20px;font-weight:700;">${city.name}</span>
          </div>
          <div style="padding:12px 14px 14px;background:#fff;">
            <div style="font-size:11px;font-weight:600;color:#B9382C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:4px;">${city.region}</div>
            <p style="font-size:12px;line-height:1.45;color:#5C574F;margin:0 0 10px;">${city.tagline}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="font-size:11px;color:#1E1D1B;font-weight:600;background:#F6F0E5;padding:3px 8px;border-radius:99px;">${city.recommendedDays}</span>
              <button data-open-city="${city.slug}" style="background:#1D5C3F;color:#fff;border:none;border-radius:99px;padding:6px 12px;font-size:11.5px;font-weight:600;cursor:pointer;">
                ${openGuideLabel} →
              </button>
            </div>
          </div>
        </div>
      `

      const btn = popupContainer.querySelector(`[data-open-city="${city.slug}"]`)
      if (btn) {
        btn.addEventListener('click', () => navigate(`/cities/${city.slug}`))
      }

      marker.bindPopup(popupContainer, {
        className: 'italy-popup',
        maxWidth: 260,
      })

      marker.on('click', () => {
        if (onSelectCity) onSelectCity(city)
      })
    })
  }, [displayCities, activeSlug, showRoute, navigate, onSelectCity, t, i18n.language])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !activeSlug) return
    const target = displayCities.find((c) => c.slug === activeSlug)
    if (target) {
      map.flyTo(target.coordinates, Math.max(map.getZoom(), 7), { duration: 0.7 })
    }
  }, [activeSlug, displayCities])

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-italy-sand shadow-md bg-italy-beige"
      style={{ height }}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  )
}
