import { IMG } from './images'

export const RECOMMENDED_EXPERIENCES = [
  {
    id: 'exp-gondola',
    title: 'Drift Through Venice’s Hidden Canals',
    city: 'Venice',
    citySlug: 'venice',
    duration: '30–40 min',
    price: 'Est. €90/boat',
    category: 'Boat Trip',
    description: 'Glide silently past Gothic palaces and quiet stone footbridges just beyond the bustle of the Grand Canal.',
    image: IMG.gondola_ride,
  },
  {
    id: 'exp-pasta',
    title: 'Hands-On Fresh Pasta Workshop',
    city: 'Bologna',
    citySlug: 'bologna',
    duration: '3 hrs',
    price: 'Est. €65–€95',
    category: 'Cooking Class',
    description: 'Roll silky egg dough by hand with local sfogline and savor your own tagliatelle al ragù and tortellini.',
    image: IMG.cooking_class,
  },
  {
    id: 'exp-amalfi',
    title: 'Amalfi Coast Wooden Boat Day',
    city: 'Amalfi',
    citySlug: 'amalfi',
    duration: 'Full day',
    price: 'Est. €85–€160',
    category: 'Coastal Cruise',
    description: 'Sail beneath dramatic limestone cliffs, swim in emerald coves, and view Positano from the sparkling sea.',
    image: IMG.boat_amalfi,
  },
  {
    id: 'exp-tuscany',
    title: 'Chianti Hills Wine Tasting',
    city: 'Florence',
    citySlug: 'florence',
    duration: '5 hrs',
    price: 'Est. €65–€115',
    category: 'Food & Wine',
    description: 'Explore cypress-lined hills and historic stone cellars while sampling olive oils and Tuscan vintages.',
    image: IMG.wine_tasting,
  },
]

export const TRAVEL_INSPIRATION = [
  {
    id: 'insp-first-timers',
    eyebrow: 'Classic Route',
    title: 'The Golden 10-Day First Trip to Italy',
    summary:
      'Link Rome (4 days), Florence (3 days), Venice (2 days), and a coastal escape or Pisa stop effortlessly by high-speed Frecciarossa & Italo trains.',
    tags: ['First Time', 'By Train'],
    image: IMG.florence_hero,
    link: '/planner',
    cta: 'Build This Route',
  },
  {
    id: 'insp-food',
    eyebrow: 'Culinary Journey',
    title: 'Eat Your Way from Bologna to Naples',
    summary:
      'Trace Italy’s most beloved regional flavors: tortellini in brodo, Tuscan schiacciata, Roman carbonara, and authentic wood-fired Margherita pizza.',
    tags: ['Food Lovers', 'Culture'],
    image: IMG.pizza,
    link: '/food',
    cta: 'Explore Food Guide',
  },
  {
    id: 'insp-tuscany',
    eyebrow: 'Slow Travel',
    title: 'Scenic Hills, Lemon Groves & Quiet Gems',
    summary:
      'Swap peak-season crowds for sunset viewpoints in Verona, royal chocolate cafés in Turin, and misty morning hills across Val d’Orcia.',
    tags: ['Scenic', 'Hidden Gems'],
    image: IMG.hero_tuscany,
    link: '/explore',
    cta: 'Explore Italy Map',
  },
]

// High-speed rail connections & approximate durations between major destinations
export const TRAIN_CONNECTIONS = [
  { from: 'Rome', to: 'Florence', time: '1 hr 35 min', estimate: 'Est. €20–€55' },
  { from: 'Florence', to: 'Bologna', time: '38 min', estimate: 'Est. €12–€30' },
  { from: 'Bologna', to: 'Venice', time: '1 hr 30 min', estimate: 'Est. €18–€45' },
  { from: 'Venice', to: 'Verona', time: '1 hr 15 min', estimate: 'Est. €10–€32' },
  { from: 'Verona', to: 'Milan', time: '1 hr 15 min', estimate: 'Est. €15–€38' },
  { from: 'Milan', to: 'Turin', time: '50 min–1 hr', estimate: 'Est. €15–€35' },
  { from: 'Florence', to: 'Pisa', time: '1 hr', estimate: 'Est. €9 (regional)' },
  { from: 'Rome', to: 'Naples', time: '1 hr 10 min', estimate: 'Est. €18–€45' },
  { from: 'Naples', to: 'Amalfi', time: '1 hr 30 min–2 hr', estimate: 'Est. €15–€28 (train + ferry/bus)' },
  { from: 'Milan', to: 'Rome', time: '3 hrs', estimate: 'Est. €35–€95' },
]

export const TRAVEL_ESSENTIALS = [
  { title: 'Currency & Payments', detail: 'Euro (€). Cards and contactless pay are widely accepted in cities; carry small cash (€20–€50) for markets, tiny cafés, and tips.' },
  { title: 'Power Plugs', detail: 'Type C, F, and L (230V, 50Hz). Bring a universal European adapter for modern hotels and historic rooms.' },
  { title: 'Dining Etiquette', detail: 'Many restaurants add a small "coperto" (table bread/service fee, €1.50–€4/person). Tipping is appreciated but optional for great service.' },
  { title: 'Ticket Validation', detail: 'Always validate paper bus and regional train tickets in the yellow/green machine before boarding to avoid steep fines.' },
  { title: 'Emergency Numbers', detail: 'Call 112 anywhere in Italy for unified European police, fire, or medical emergencies.' },
  { title: 'Water Fountains', detail: 'Public stone drinking fountains ("nasoni" in Rome) supply free, cold, safe potable water—bring a refillable bottle!' },
]

export const ABOUT_FAQS = [
  {
    q: 'Are the prices and discounts on Discover Italy guaranteed exact rates?',
    a: 'No — ticket prices, hotel rates, transit fares, and tourist pass offers change seasonally. All prices shown are clearly labeled estimates in euros (€) based on typical published ranges so you can budget realistically. Always double-check current prices and student/discount eligibility on the linked official sites.',
  },
  {
    q: 'Can I actually book hotels or attractions directly on this website?',
    a: 'No. We never show fake booking confirmations. Every hotel and official landmark link directs you straight to the real official website or external search page in a new tab.',
  },
  {
    q: 'Where is my Travel Planner itinerary saved?',
    a: 'Your custom day-by-day itinerary is stored privately inside your own browser using localStorage, so you can explore other pages, add attractions or restaurants, and return anytime without losing your plan.',
  },
  {
    q: 'How easy is it to add new cities to the guide?',
    a: 'Each city is stored in its own clean JavaScript data module inside src/data/cities/. Adding a new module and registering it in src/data/cities/index.js automatically wires it into the map, search, filters, city page, and travel planner.',
  },
]
