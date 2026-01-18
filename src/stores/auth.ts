import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import { authApi } from '@/api'
import type { User } from '@/api'

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  // Инициализация - проверка сохраненного токена и получение данных пользователя
  async function init() {
    const savedToken = localStorage.getItem('token')
    if (savedToken) {
      token.value = savedToken
      try {
        user.value = await authApi.me()
      } catch {
        // Токен невалиден - очищаем
        logout()
      }
    }
  }

  // Получить данные пользователя
  async function fetchUser() {
    try {
      user.value = await authApi.me()
    } catch {
      // Игнорируем ошибки
    }
  }

  async function login(email: string, password: string) {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await authApi.login(email, password)
      
      token.value = response.access_token
      localStorage.setItem('token', response.access_token)
      
      // Получаем данные пользователя после логина
      await fetchUser()
      
      router.push('/app')
    } catch (e) {
      if (e instanceof Error) {
        if (e.message === 'LOGIN_BAD_CREDENTIALS') {
          error.value = 'Неверный email или пароль'
        } else {
          error.value = e.message || 'Ошибка авторизации'
        }
      } else {
        error.value = 'Ошибка подключения к серверу'
      }
      throw e
    } finally {
      isLoading.value = false
    }
  }

  async function register(email: string, password: string) {
    isLoading.value = true
    error.value = null
    
    try {
      // Сначала регистрируем
      await authApi.register({ email, password })
      
      // Потом логинимся (API не возвращает токен при регистрации)
      const authResponse = await authApi.login(email, password)
      
      token.value = authResponse.access_token
      localStorage.setItem('token', authResponse.access_token)
      
      // Получаем данные пользователя
      await fetchUser()
      
      router.push('/app')
    } catch (e) {
      if (e instanceof Error) {
        if (e.message === 'REGISTER_USER_ALREADY_EXISTS') {
          error.value = 'Пользователь с таким email уже существует'
        } else if (e.message.includes('REGISTER_INVALID_PASSWORD')) {
          error.value = 'Пароль должен быть не менее 8 символов'
        } else {
          error.value = e.message || 'Ошибка регистрации'
        }
      } else {
        error.value = 'Ошибка подключения к серверу'
      }
      throw e
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      await authApi.logout()
    } catch {
      // Игнорируем ошибки при логауте
    }
    
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    router.push('/')
  }

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    init,
    fetchUser,
    login,
    register,
    logout
  }
})

export type { User }
