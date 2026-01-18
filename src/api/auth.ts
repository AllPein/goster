import { api } from './client'
import { API_BASE_URL } from './config'

export interface User {
  id: string
  email: string
  is_active: boolean
  is_superuser: boolean
  is_verified: boolean
}

export interface RegisterRequest {
  email: string
  password: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
}

export const authApi = {
  // Логин использует form-urlencoded с username/password
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const formData = new URLSearchParams()
    formData.append('username', email)
    formData.append('password', password)
    
    const response = await fetch(`${API_BASE_URL}/auth/jwt/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.detail || 'Ошибка авторизации')
    }
    
    return response.json()
  },
  
  // Регистрация возвращает только данные пользователя
  register: (data: RegisterRequest): Promise<User> => 
    api.post<User>('/auth/register', data),
  
  // Получить текущего пользователя
  me: () =>
    api.get<User>('/users/me'),
  
  logout: () => 
    api.post<void>('/auth/jwt/logout'),
}
