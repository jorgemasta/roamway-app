import { create } from "zustand"

import { MOCK_CITIES, MOCK_TOURS, MOCK_POIS } from "@/data/mockData"
import { City, Tour, POI } from "@/models/types"

interface TourStore {
  cities: City[]
  tours: Tour[]
  pois: POI[]
  getCityById: (id: string) => City | undefined
  getTourById: (id: string) => Tour | undefined
  getPoiById: (id: string) => POI | undefined
  getToursByCity: (cityId: string) => Tour[]
  getPoisByTour: (tourId: string) => POI[]
  getPoisByIds: (poiIds: string[]) => POI[]
}

export const useTourStore = create<TourStore>((set, get) => ({
  cities: MOCK_CITIES,
  tours: MOCK_TOURS,
  pois: MOCK_POIS,

  getCityById: (id: string) => {
    return get().cities.find((city) => city.id === id)
  },

  getTourById: (id: string) => {
    return get().tours.find((tour) => tour.id === id)
  },

  getPoiById: (id: string) => {
    return get().pois.find((poi) => poi.id === id)
  },

  getToursByCity: (cityId: string) => {
    return get().tours.filter((tour) => tour.cityId === cityId)
  },

  getPoisByTour: (tourId: string) => {
    return get().pois.filter((poi) => poi.tourId === tourId)
  },

  getPoisByIds: (poiIds: string[]) => {
    return poiIds.map((id) => get().getPoiById(id)).filter(Boolean) as POI[]
  },
}))
