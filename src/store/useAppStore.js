import { create } from 'zustand'
import { recommendCropsAPI, diagnoseDiseaseAPI } from '../services/api.js'

const useAppStore = create((set, get) => ({
  loading: false,
  recommendations: [],
  diagnosis: null,

  recommendCrops: async (payload) => {
    set({ loading: true })
    try {
      const data = await recommendCropsAPI(payload)
      set({ recommendations: data })
    } finally {
      set({ loading: false })
    }
  },

  diagnoseDisease: async (file, meta) => {
    set({ loading: true })
    try {
      const res = await diagnoseDiseaseAPI(file, meta)
      set({ diagnosis: res })
    } finally {
      set({ loading: false })
    }
  },
}))

export default useAppStore
