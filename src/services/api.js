import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/backend',
  headers: {
    'Content-Type': 'text/plain',
  },
  timeout: 15000,
})

export async function createShortUrl(originalUrl) {
  try {
    const response = await api.post('/short', originalUrl, {
      transformRequest: [(data) => data],
      responseType: 'text',
    })
    const shortUrl = response.data.trim()

    if (!shortUrl) {
      throw new Error('The server returned an empty short URL. Please try again.')
    }

    return shortUrl
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const serverMessage =
        typeof error.response?.data === 'string' ? error.response.data.trim() : ''

      if (serverMessage) {
        throw new Error(serverMessage)
      }

      if (error.code === 'ECONNABORTED') {
        throw new Error('The request took too long. Check your connection and try again.')
      }

      if (!error.response) {
        throw new Error('Could not reach the Linkly service. Make sure the backend is running on port 6060.')
      }

      throw new Error(`The server could not shorten this link (HTTP ${error.response.status}).`)
    }

    throw error
  }
}
