import { environment } from '@/config/env'
import { httpClient } from '@/api/HttpClient'

export const mediaApi = {
  async loadAsset(resourceUrl: string, signal?: AbortSignal): Promise<string> {
    const base = new URL(environment.apiBaseUrl + '/', window.location.origin)
    const asset = new URL(resourceUrl, base)
    // Use the configured API host for authenticated media, including absolute links from the backend.
    const endpoint = asset.pathname.startsWith(base.pathname)
      ? asset.pathname.slice(base.pathname.length)
      : asset.pathname
    const blob = await httpClient.getBlob('/' + endpoint + asset.search, signal)
    return URL.createObjectURL(blob)
  },

  async loadAssetById(assetId: string, signal?: AbortSignal): Promise<string> {
    const blob = await httpClient.getBlob('media/assets/' + encodeURIComponent(assetId), signal)
    return URL.createObjectURL(blob)
  },
}
