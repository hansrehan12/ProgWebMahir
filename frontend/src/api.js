import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL?.trim()

export const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  if (!baseURL) {
    throw new Error('Atur VITE_API_URL di file .env frontend terlebih dahulu.')
  }
  return config
})

export function errorMessage(error) {
  return Object.values(error.response?.data?.errors ?? {})[0]?.[0]
    ?? error.response?.data?.message
    ?? (error.code === 'ERR_NETWORK' ? 'API tidak dapat dihubungi. Periksa koneksi dan server Laravel.' : error.message)
}
