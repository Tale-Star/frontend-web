const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

export const environment = {
  apiBaseUrl: (configuredBaseUrl || '/api/v1').replace(/\/+$/, ''),
}
