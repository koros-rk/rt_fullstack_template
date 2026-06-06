import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// apiClient.interceptors.request.use(TokenInterceptor)
// apiClient.interceptors.response.use((res) => res, RefreshInterceptor)
