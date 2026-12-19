// Centralized registry of verified Italian travel photography.
// Local assets in /images/ are served directly from Vite's public folder.
// Remote assets are verified Wikimedia Commons photographs.

export const IMG = {
  // Local signature editorial photography
  hero_italy: '/images/hero-italy.jpg',
  hero_tuscany: '/images/tuscany-inspiration.jpg',
  hotel_luxury: '/images/italian-hotel-luxury.jpg',
  hotel_budget: '/images/italian-hotel-budget.jpg',

  // City Heroes
  rome_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg/960px-Rom_%28IT%29%2C_Kolosseum_--_2024_--_0610.jpg',
  venice_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Canal_Grande_from_Rialto_bridge_SW.jpg/960px-Canal_Grande_from_Rialto_bridge_SW.jpg',
  florence_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Florence_Duomo_from_Piazzale_Michelangelo_04_2024_6980.jpg/960px-Florence_Duomo_from_Piazzale_Michelangelo_04_2024_6980.jpg',
  milan_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/960px-Milan_Cathedral_from_Piazza_del_Duomo.jpg',
  naples_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Napoli_-_Maschio_Angioino_-_202209302342_3.jpg/960px-Napoli_-_Maschio_Angioino_-_202209302342_3.jpg',
  pisa_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Pisa-Piazza_dei_Miracoli-10-Totale_von_Baptisterium-1983-gje.jpg/960px-Pisa-Piazza_dei_Miracoli-10-Totale_von_Baptisterium-1983-gje.jpg',
  verona_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Verona_cityscape_sunny.jpg/960px-Verona_cityscape_sunny.jpg',
  bologna_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Two_towers_in_Bologna_1.jpg/960px-Two_towers_in_Bologna_1.jpg',
  amalfi_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg/960px-Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg',
  turin_hero: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Torino_Piazza_Castello_11.jpg/960px-Torino_Piazza_Castello_11.jpg',

  // Rome
  colosseum: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Rome_Colosseum_exterior_2.jpg/960px-Rome_Colosseum_exterior_2.jpg',
  vatican_museums: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Galleria_delle_carte_geografiche_%28Vatican_Museums%29_September_2015-5.jpg/960px-Galleria_delle_carte_geografiche_%28Vatican_Museums%29_September_2015-5.jpg',
  trevi_fountain: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Trevi_Fountain_-_Roma.jpg/960px-Trevi_Fountain_-_Roma.jpg',
  pantheon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Rome_Pantheon_facade_and_Piazza_della_Rotonda.jpg/960px-Rome_Pantheon_facade_and_Piazza_della_Rotonda.jpg',
  roman_forum: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Roman_Forum_Basilica_Giulia.jpg/960px-Roman_Forum_Basilica_Giulia.jpg',
  spanish_steps: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Piazza_di_Spagna_%28Rome%29_0004.jpg/960px-Piazza_di_Spagna_%28Rome%29_0004.jpg',
  trastevere: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Santa_Maria_in_Trastevere_fountain.jpg/960px-Santa_Maria_in_Trastevere_fountain.jpg',
  castel_sant_angelo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Castel_Sant%27Angelo_at_Night.jpg/960px-Castel_Sant%27Angelo_at_Night.jpg',
  villa_borghese: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Ingresso_monumentale_di_Villa_Borghese_a_Roma_su_piazzale_Flaminio_2018-02.jpg/960px-Ingresso_monumentale_di_Villa_Borghese_a_Roma_su_piazzale_Flaminio_2018-02.jpg',
  piazza_navona: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Piazza_Navona_%28Rome%29_at_night.jpg/960px-Piazza_Navona_%28Rome%29_at_night.jpg',
  via_condotti: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Dolce_%26_Gabbana%2C_Via_dei_Condotti_%2846129645824%29.jpg/960px-Dolce_%26_Gabbana%2C_Via_dei_Condotti_%2846129645824%29.jpg',

  // Venice
  st_marks_square: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Venezia_Basilica_di_San_Marco_Fassade_2.jpg/960px-Venezia_Basilica_di_San_Marco_Fassade_2.jpg',
  piazza_san_marco_night: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Piazza_San_Marco_%28Venice%29_at_night-msu-2021-6449-.jpg/960px-Piazza_San_Marco_%28Venice%29_at_night-msu-2021-6449-.jpg',
  doges_palace: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/%28Venice%29_Doge%27s_Palace_and_campanile_of_St._Mark%27s_Basilica_facing_the_sea.jpg/960px-%28Venice%29_Doge%27s_Palace_and_campanile_of_St._Mark%27s_Basilica_facing_the_sea.jpg',
  rialto_bridge: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Rialto_2025_4.jpg/960px-Rialto_2025_4.jpg',
  bridge_of_sighs: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Bridge_of_Sighs_sea_facade_Venice.jpg/960px-Bridge_of_Sighs_sea_facade_Venice.jpg',
  murano: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/The_Venetian_Lagoon_ESA25362327.jpg/960px-The_Venetian_Lagoon_ESA25362327.jpg',
  burano: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Burano_Venice_17.jpg/960px-Burano_Venice_17.jpg',

  // Florence
  florence_duomo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Dome_of_Santa_Maria_del_Fiore%2C_Florence_01.jpg/960px-Dome_of_Santa_Maria_del_Fiore%2C_Florence_01.jpg',
  uffizi: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Florence%2C_Italy_-_panoramio_%28125%29.jpg/960px-Florence%2C_Italy_-_panoramio_%28125%29.jpg',
  ponte_vecchio: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Ponte_Vecchio_and_river_Arno%2C_Florence%2C_Italy.jpg/960px-Ponte_Vecchio_and_river_Arno%2C_Florence%2C_Italy.jpg',
  accademia_david: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/%27David%27_by_Michelangelo_Fir_JBU004.jpg/960px-%27David%27_by_Michelangelo_Fir_JBU004.jpg',
  pitti_palace: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Palazzo_Pitti_nel_tardo_pomeriggio.jpg/960px-Palazzo_Pitti_nel_tardo_pomeriggio.jpg',
  piazzale_michelangelo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Florence_Duomo_from_Piazzale_Michelangelo_04_2024_6980.jpg/960px-Florence_Duomo_from_Piazzale_Michelangelo_04_2024_6980.jpg',
  palazzo_vecchio: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Piazza_della_signoria%2C_palazzo_vecchio%2C_veduta_01.jpg/960px-Piazza_della_signoria%2C_palazzo_vecchio%2C_veduta_01.jpg',

  // Milan
  milan_duomo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/960px-Milan_Cathedral_from_Piazza_del_Duomo.jpg',
  galleria_vittorio: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Galleria_Milano_%28179532365%29.jpeg/960px-Galleria_Milano_%28179532365%29.jpeg',
  sforza_castle: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/20110725_Castello_Sforzesco_Milan_5557.jpg/960px-20110725_Castello_Sforzesco_Milan_5557.jpg',
  navigli: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Sunset_On_Naviglio_Grande_%28248958685%29.jpeg/960px-Sunset_On_Naviglio_Grande_%28248958685%29.jpeg',
  santa_maria_grazie: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Santa_Maria_delle_Grazie_%28Milan%29_cappelle_della_navata_08.JPG/960px-Santa_Maria_delle_Grazie_%28Milan%29_cappelle_della_navata_08.JPG',
  teatro_scala: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Exterior_Teatro_Alla_Scala_high_quality_01.jpg/960px-Exterior_Teatro_Alla_Scala_high_quality_01.jpg',
  shopping_milan: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Via_Monte_Napoleone_%28Milan%29.jpg/960px-Via_Monte_Napoleone_%28Milan%29.jpg',

  // Naples
  pompeii: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Vesuvius_from_Pompeii_March_2025.jpg/960px-Vesuvius_from_Pompeii_March_2025.jpg',
  vesuvius: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Il_cratere_del_Vulcano_-_panoramio.jpg/960px-Il_cratere_del_Vulcano_-_panoramio.jpg',
  castel_ovo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Castel_dell%27_Ovo.jpg/960px-Castel_dell%27_Ovo.jpg',
  piazza_plebiscito: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/P.Plebiscito_Napoli.jpg/960px-P.Plebiscito_Napoli.jpg',
  naples_museum: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Natmuseumnaples.jpg',

  // Pisa
  leaning_tower: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/960px-Italy_-_Pisa_-_Leaning_Tower.jpg',
  pisa_baptistery: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Pisa_Baptistry%2C_Pisa%2C_Italy.jpg/960px-Pisa_Baptistry%2C_Pisa%2C_Italy.jpg',
  pisa_cathedral: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/View_of_the_Cathedral_facade_from_the_Baptistry_%28Pisa%29.jpg/960px-View_of_the_Cathedral_facade_from_the_Baptistry_%28Pisa%29.jpg',
  camposanto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pisa_-_Camposanto_monumentale%2C_esterno.JPG/960px-Pisa_-_Camposanto_monumentale%2C_esterno.JPG',
  piazza_cavalieri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Pisa%2C_palazzo_della_carovana_00_piazza_dei_cavalieri.jpg/960px-Pisa%2C_palazzo_della_carovana_00_piazza_dei_cavalieri.jpg',
  arno_pisa: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Italy_-_Pisa.jpg/960px-Italy_-_Pisa.jpg',

  // Verona
  verona_arena: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Verona_Arena.JPG/960px-Verona_Arena.JPG',
  piazza_erbe: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Piazza_delle_Erbe_%28Verona%29.jpg/960px-Piazza_delle_Erbe_%28Verona%29.jpg',
  castelvecchio: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Italy_-_Verona_-_Ponte_Scaligero.jpg/960px-Italy_-_Verona_-_Ponte_Scaligero.jpg',
  ponte_pietra: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Verona_%28119277577%29.jpeg/960px-Verona_%28119277577%29.jpeg',
  giardino_giusti: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/1993-1994-Giardino_Giusti_%28Verona%29-testo_e_photo_Paolo_Villa-nA2-tesi_Accademia_Belle_Arti_Bologna-portone_di_Palazzo_Giusti.jpg/960px-1993-1994-Giardino_Giusti_%28Verona%29-testo_e_photo_Paolo_Villa-nA2-tesi_Accademia_Belle_Arti_Bologna-portone_di_Palazzo_Giusti.jpg',

  // Bologna
  two_towers: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Asinelli_e_Garisenda.jpg/960px-Asinelli_e_Garisenda.jpg',
  piazza_maggiore: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Veduta_della_Basilica_di_San_Petronio_da_piazza_Maggiore%2C_Bologna.jpg/960px-Veduta_della_Basilica_di_San_Petronio_da_piazza_Maggiore%2C_Bologna.jpg',
  sanctuary_luca: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Santuario_della_Beata_Vergine_di_San_Luca.jpg/960px-Santuario_della_Beata_Vergine_di_San_Luca.jpg',
  archiginnasio: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Bologna%2C_Archiginnasio_02.JPG/960px-Bologna%2C_Archiginnasio_02.JPG',
  bologna_porticoes: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Portici-1.jpg/960px-Portici-1.jpg',
  fountain_neptune: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/%28Bologna%29_-_Fontana_del_Nettuno.jpg/960px-%28Bologna%29_-_Fontana_del_Nettuno.jpg',

  // Amalfi Coast
  amalfi_cathedral: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Amalfi_BW_2013-05-15_10-09-21.jpg/960px-Amalfi_BW_2013-05-15_10-09-21.jpg',
  positano: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Positano_Sunset.JPG/960px-Positano_Sunset.JPG',
  ravello: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Ravello%2C_Villa_Rufolo_-_panoramio.jpg/960px-Ravello%2C_Villa_Rufolo_-_panoramio.jpg',
  emerald_grotto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/SA-Amalfi-1967-grotta-di-smeraldo.jpg/960px-SA-Amalfi-1967-grotta-di-smeraldo.jpg',
  path_gods: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Sentiero_degli_Dei_01.jpg/960px-Sentiero_degli_Dei_01.jpg',
  atrani: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Atrani.JPG/960px-Atrani.JPG',

  // Turin
  mole_antonelliana: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/2026-06-10-Mole-Antonelliana.jpg/960px-2026-06-10-Mole-Antonelliana.jpg',
  royal_palace_turin: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Torino_Piazza_Castello_-_panoramio.jpg/960px-Torino_Piazza_Castello_-_panoramio.jpg',
  egyptian_museum_turin: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/CairoEgMuseumTaaMaskMostlyPhotographed.jpg/960px-CairoEgMuseumTaaMaskMostlyPhotographed.jpg',
  piazza_san_carlo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Turin_piazza_san_carlo_2009.JPG/960px-Turin_piazza_san_carlo_2009.JPG',
  valentino_castle: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Castello_del_Valentino_-_Castle_of_Valentino_Park_-_Turin-_Torino.jpg/960px-Castello_del_Valentino_-_Castle_of_Valentino_Park_-_Turin-_Torino.jpg',
  superga: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/La_basilica_al_tramonto.jpg/960px-La_basilica_al_tramonto.jpg',

  // Traditional Food & Dining
  pizza: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg/960px-Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg',
  pasta: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Tagliatelle_al_rag%C3%B9_%28image_modified%29.jpg/960px-Tagliatelle_al_rag%C3%B9_%28image_modified%29.jpg',
  carbonara: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Spaghetti_alla_Carbonara_2.jpg/960px-Spaghetti_alla_Carbonara_2.jpg',
  cacio_pepe: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Cacio_e_pepe.jpg/960px-Cacio_e_pepe.jpg',
  gelato: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Delicious_Gelato_on_display.jpg/960px-Delicious_Gelato_on_display.jpg',
  tiramisu: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/DSC_7219_Decadent_tiramisu_slice_topped_with_whipped_cream_toasted_almond_flakes_and_an_edible_violet_on_a_white_plate.jpg/960px-DSC_7219_Decadent_tiramisu_slice_topped_with_whipped_cream_toasted_almond_flakes_and_an_edible_violet_on_a_white_plate.jpg',
  risotto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg/960px-Risotto_with_speck_and_goat_cheese_%286101067436%29.jpg',
  lasagna: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Lasagne_-_stonesoup.jpg/960px-Lasagne_-_stonesoup.jpg',
  focaccia: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Focaccia_with_Crumb.jpg/960px-Focaccia_with_Crumb.jpg',
  espresso: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg/960px-Tazzina_di_caff%C3%A8_a_Ventimiglia.jpg',
  cannoli: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Cannoli_siciliani_al_Caff%C3%A8_Impero%2C_ad_Alcamo.jpg/960px-Cannoli_siciliani_al_Caff%C3%A8_Impero%2C_ad_Alcamo.jpg',
  venice_cicchetti: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Cicchetti_Venezia_%281%29.jpg/960px-Cicchetti_Venezia_%281%29.jpg',
  turin_bicerin: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/2016_1128_Turin_Bicerin_02.jpg/960px-2016_1128_Turin_Bicerin_02.jpg',
  amalfi_limoncello: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Limone_and_Limoncello.jpg/960px-Limone_and_Limoncello.jpg',
  pesto: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/BasilPesto.JPG/960px-BasilPesto.JPG',
  sfogliatella: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sfogliatelle_ricce_e_frolle.jpg/960px-Sfogliatelle_ricce_e_frolle.jpg',
  tortellini: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Tortellini_Bolognesi.jpg/960px-Tortellini_Bolognesi.jpg',

  // Real Iconic Hotels & Properties
  hotel_danieli: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Hotel_Danieli-dandolo_2012.jpg/960px-Hotel_Danieli-dandolo_2012.jpg',
  grand_hotel_milano: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/3668MilanoGrandHotel.JPG',
  villa_cimbrone: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Villa_Cimbrone_Ravello_II.jpg/960px-Villa_Cimbrone_Ravello_II.jpg',

  // Activities
  gondola_ride: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Gondola_Ride.jpg/960px-Gondola_Ride.jpg',
  cooking_class: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Nests_of_tagliatelle_bolognesi.jpg',
  wine_tasting: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Fiasco_di_vino_rosso_da_tavola_Monteriggioni.jpg',
  vespa_tour: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/PerthVespa.jpg/960px-PerthVespa.jpg',
  boat_amalfi: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Italie_2020_%2849608950896%29.jpg/960px-Italie_2020_%2849608950896%29.jpg',

  // Souvenirs
  murano_souvenir: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Bowl_MET_DP100236.jpg/960px-Bowl_MET_DP100236.jpg',
  ceramics_italy: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Assiette_Castel_Durante_Lille_130108.jpg/960px-Assiette_Castel_Durante_Lille_130108.jpg',
  italian_chocolate: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Gianduiotti.jpg/960px-Gianduiotti.jpg',
  italian_olive_oil: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Oliven_V1.jpg/960px-Oliven_V1.jpg',
  venetian_mask: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Venice_Carnival_-_Masked_Lovers_%282010%29.jpg/960px-Venice_Carnival_-_Masked_Lovers_%282010%29.jpg',
  leather_goods: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/SantaCroceSullArno3.jpg/960px-SantaCroceSullArno3.jpg',
}
