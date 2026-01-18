<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { documentsApi } from '@/api'
import type { DocumentResponse } from '@/api'

const documents = ref<DocumentResponse[]>([])
const isLoading = ref(true)
const error = ref<string | null>(null)
const downloadingId = ref<string | null>(null)

onMounted(async () => {
  await loadDocuments()
})

async function loadDocuments() {
  isLoading.value = true
  error.value = null
  
  try {
    const response = await documentsApi.getDocuments()
    documents.value = response.documents
  } catch (e) {
    error.value = 'Не удалось загрузить документы'
    console.error('Load documents error:', e)
  } finally {
    isLoading.value = false
  }
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

async function downloadDocument(doc: DocumentResponse) {
  downloadingId.value = doc.id
  
  try {
    await documentsApi.downloadFixed(doc.id, doc.filename)
  } catch (e) {
    error.value = 'Ошибка при скачивании файла'
    console.error('Download error:', e)
  } finally {
    downloadingId.value = null
  }
}
</script>

<template>
  <div class="documents-view">
    <div class="documents-header">
      <h1>Мои документы</h1>
      <RouterLink to="/app" class="btn btn-primary">
        + Новый документ
      </RouterLink>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="loading-state">
      <div class="spinner"></div>
      <p>Загрузка документов...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-state">
      <p>{{ error }}</p>
      <button class="btn btn-primary" @click="loadDocuments">
        Попробовать снова
      </button>
    </div>

    <!-- Empty State -->
    <div v-else-if="documents.length === 0" class="empty-state">
      <div class="empty-icon">📁</div>
      <h2>Нет документов</h2>
      <p>Загрузите первый документ для форматирования</p>
      <RouterLink to="/app" class="btn btn-primary">
        Загрузить документ
      </RouterLink>
    </div>

    <!-- Documents List -->
    <div v-else class="documents-list">
      <div
        v-for="doc in documents"
        :key="doc.id"
        class="document-card"
      >
        <div class="document-icon">📄</div>
        <div class="document-info">
          <h3>{{ doc.filename }}</h3>
          <p>{{ formatDate(doc.created_at) }}</p>
        </div>
        <div class="document-actions">
          <button 
            class="btn btn-primary btn-sm" 
            @click="downloadDocument(doc)"
            :disabled="downloadingId === doc.id"
          >
            {{ downloadingId === doc.id ? 'Загрузка...' : 'Скачать' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.documents-view {
  max-width: 900px;
}

.documents-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.documents-header h1 {
  font-size: 1.5rem;
}

.loading-state {
  text-align: center;
  padding: 4rem 2rem;
}

.loading-state .spinner {
  width: 3rem;
  height: 3rem;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  margin: 0 auto 1rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  color: var(--color-text-secondary);
}

.error-state {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--color-bg);
  border-radius: 1rem;
  border: 1px solid var(--color-border);
}

.error-state p {
  color: var(--color-error);
  margin-bottom: 1rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--color-bg);
  border-radius: 1rem;
  border: 1px solid var(--color-border);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h2 {
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--color-text-secondary);
  margin-bottom: 1.5rem;
}

.documents-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.document-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  transition: border-color 0.2s;
}

.document-card:hover {
  border-color: var(--color-primary);
}

.document-icon {
  font-size: 2rem;
}

.document-info {
  flex: 1;
  min-width: 0;
}

.document-info h3 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.document-info p {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.document-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
