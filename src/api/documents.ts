import { api } from './client'
import { API_BASE_URL } from './config'

export interface DocumentResponse {
  id: string
  filename: string
  created_at: string
}

export interface DocumentListResponse {
  documents: DocumentResponse[]
  total: number
}

export const documentsApi = {
  // Загрузить документ на форматирование
  process: async (file: File): Promise<DocumentResponse> => {
    const formData = new FormData()
    formData.append('file', file)
    
    return api.post<DocumentResponse>('/api/documents/process', formData)
  },
  
  // Получить список документов пользователя
  getDocuments: () => 
    api.get<DocumentListResponse>('/api/documents/'),
  
  // Получить информацию о документе
  getDocument: (documentId: string) =>
    api.get<DocumentResponse>(`/api/documents/${documentId}`),
  
  // Скачать исправленный документ
  downloadFixed: async (documentId: string, filename?: string): Promise<void> => {
    const token = localStorage.getItem('token')
    
    const response = await fetch(`${API_BASE_URL}/api/documents/${documentId}/fixed`, {
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    })
    
    if (!response.ok) {
      throw new Error('Ошибка при скачивании файла')
    }
    
    const blob = await response.blob()
    
    // Получаем имя файла из заголовка или используем переданное
    const contentDisposition = response.headers.get('content-disposition')
    let downloadFilename = filename || 'document_fixed.docx'
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?([^";\n]+)"?/)
      if (match) {
        downloadFilename = match[1]
      }
    }
    
    // Создаём ссылку и скачиваем
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = downloadFilename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  },
  
  // Скачать оригинальный документ
  downloadOriginal: async (documentId: string, filename?: string): Promise<void> => {
    const token = localStorage.getItem('token')
    
    const response = await fetch(`${API_BASE_URL}/api/documents/${documentId}/original`, {
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    })
    
    if (!response.ok) {
      throw new Error('Ошибка при скачивании файла')
    }
    
    const blob = await response.blob()
    
    const contentDisposition = response.headers.get('content-disposition')
    let downloadFilename = filename || 'document_original.docx'
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?([^";\n]+)"?/)
      if (match) {
        downloadFilename = match[1]
      }
    }
    
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = downloadFilename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }
}
