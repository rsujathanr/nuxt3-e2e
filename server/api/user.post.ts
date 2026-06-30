import { proxyRequest } from 'h3'

export default defineEventHandler((event) => {
  const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:8080'
  return proxyRequest(event, `${backendUrl}/api/user`)
})
