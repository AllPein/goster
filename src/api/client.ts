import { API_BASE_URL } from './config'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: Record<string, unknown> | FormData
  headers?: Record<string, string>
}

class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data?: unknown
  ) {
    super(`API Error: ${status} ${statusText}`)
    this.name = 'ApiError'
  }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers = {} } = options

  const token = localStorage.getItem('token')
  
  const requestHeaders: Record<string, string> = {
    ...headers,
  }

  if (token) {
    requestHeaders['Authorization'] = `Bearer ${token}`
  }

  // Не устанавливаем Content-Type для FormData - браузер сделает это сам
  if (body && !(body instanceof FormData)) {
    requestHeaders['Content-Type'] = 'application/json'
  }

  const config: RequestInit = {
    method,
    headers: requestHeaders,
  }

  if (body) {
    config.body = body instanceof FormData ? body : JSON.stringify(body)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  if (!response.ok) {
    let errorData
    try {
      errorData = await response.json()
    } catch {
      errorData = null
    }
    throw new ApiError(response.status, response.statusText, errorData)
  }

  // Для blob ответов (скачивание файлов)
  const contentType = response.headers.get('content-type')
  if (contentType?.includes('application/octet-stream') || contentType?.includes('application/vnd')) {
    return response.blob() as Promise<T>
  }

  // Пустой ответ
  if (response.status === 204) {
    return null as T
  }

  return response.json()
}

export const api = {
  get: <T>(endpoint: string, headers?: Record<string, string>) => 
    request<T>(endpoint, { method: 'GET', headers }),
  
  post: <T>(endpoint: string, body?: any, headers?: any) => 
    request<T>(endpoint, { method: 'POST', body, headers }),
  
  put: <T>(endpoint: string, body?: Record<string, unknown>, headers?: Record<string, string>) => 
    request<T>(endpoint, { method: 'PUT', body, headers }),
  
  delete: <T>(endpoint: string, headers?: Record<string, string>) => 
    request<T>(endpoint, { method: 'DELETE', headers }),
}

export { ApiError }
