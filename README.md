# Discover Italy — Complete Interactive Travel Guide

A modern, responsive React + Vite tourism platform for exploring Italy's top destinations, attractions, traditional food, hotels, transportation, activities, souvenirs, travel budgets, and day-by-day itineraries.

## Features

- **Homepage** — Full-bleed Amalfi Coast hero with live city search, all 10 popular destinations, recommended experiences, top attractions, interactive Italy map preview, Italian food showcase, and travel inspiration.
- **10 Complete City Travel Guides** — Rome, Venice, Florence, Milan, Naples, Pisa, Verona, Bologna, Amalfi, and Turin. Every city includes:
  - A. City introduction, historical facts, reasons to visit, best time & recommended days
  - B. Attractions with entrance estimates, locations, revealable historical facts & official links
  - C. Recommended restaurants & traditional local dishes
  - D. Hotels split clearly into **Budget** and **VIP & Luxury** with external booking/official links
  - E. Transportation options & approximate ticket prices
  - F. Activities & experiences
  - G. Souvenirs & where to buy them
  - H. Interactive **Travel Budget Calculator** (Budget / Standard / Luxury across 6 categories)
  - I. Discounts, tourist passes & offers (clearly flagged for verification)
- **Interactive Leaflet Map** (`/explore`) — Clickable markers for all 10 cities, region filtering, Grand Tour high-speed rail route toggle, inter-city train durations, and travel essentials.
- **Global Search & Filters** — Instant search modal (`Ctrl + K`) across cities, attractions, restaurants, dishes, hotels, and activities, plus dedicated filterable pages for Cities, Attractions, Food, and Hotels.
- **Interactive Travel Planner** (`/planner`) — Select city, start date, duration, travelers, and budget tier; add real attractions, restaurants, activities, or custom stops; auto-generate a suggested itinerary; reorder across days; add notes; print-friendly output; saved automatically in `localStorage`.

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router
- Leaflet (interactive map)
- Lucide React icons

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding a New City

1. Create a new data module in `src/data/cities/<city>.js` matching the shape of existing files (e.g., `rome.js`).
2. Import and add it to the `CITIES` array in `src/data/cities/index.js`.
3. It automatically appears across the Homepage, Cities directory, Interactive Map, Search modal, Attractions, Food, Hotels, and Travel Planner.

## Notes on Estimates & Links

Ticket prices, transit fares, nightly hotel rates, and tourist passes are provided as clearly labeled estimates in euros (€) for planning purposes. All hotel and attraction links point to real official websites or external search pages — no fake booking confirmations are used.
