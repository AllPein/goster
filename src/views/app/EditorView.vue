<script setup lang="ts">
import { ref } from 'vue'
import { documentsApi } from '@/api'

const file = ref<File | null>(null)
const isDragging = ref(false)
const isProcessing = ref(false)
const isComplete = ref(false)
const isDownloading = ref(false)
const error = ref<string | null>(null)
const resultFileId = ref<string | null>(null)

function handleDragOver(e: DragEvent) {
  e.preventDefault()
  isDragging.value = true
}

function handleDragLeave() {
  isDragging.value = false
}

function handleDrop(e: DragEvent) {
  e.preventDefault()
  isDragging.value = false
  
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    handleFile(files[0])
  }
}

function handleFileInput(e: Event) {
  const target = e.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    handleFile(target.files[0])
  }
}

function handleFile(f: File) {
  // Проверка типа файла - только .docx
  const allowedTypes = [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
  
  if (!allowedTypes.includes(f.type)) {
    error.value = 'Поддерживаются только файлы DOCX'
    return
  }
  
  error.value = null
  file.value = f
}

async function processDocument() {
  if (!file.value) return
  
  isProcessing.value = true
  error.value = null
  
  try {
    const response = await documentsApi.process(file.value)
    resultFileId.value = response.id
    isComplete.value = true
  } catch (e) {
    error.value = 'Ошибка при обработке документа. Попробуйте ещё раз.'
    console.error('Process error:', e)
  } finally {
    isProcessing.value = false
  }
}

async function downloadResult() {
  if (!resultFileId.value) return
  
  isDownloading.value = true
  
  try {
    await documentsApi.downloadFixed(resultFileId.value)
  } catch (e) {
    error.value = 'Ошибка при скачивании файла'
    console.error('Download error:', e)
  } finally {
    isDownloading.value = false
  }
}

function resetEditor() {
  file.value = null
  isComplete.value = false
  resultFileId.value = null
  error.value = null
}
</script>

<template>
  <div class="editor-view">
    <!-- Upload State -->
    <div v-if="!file" class="upload-section">
      <div
        class="upload-zone"
        :class="{ dragging: isDragging }"
        @dragover="handleDragOver"
        @dragleave="handleDragLeave"
        @drop="handleDrop"
      >
        <div class="upload-icon">📄</div>
        <h2>Загрузите документ</h2>
        <p>Перетащите файл сюда или нажмите для выбора</p>
        <p class="upload-formats">Поддерживаемый формат: DOCX</p>
        
        <label class="upload-button">
          <input
            type="file"
            accept=".docx"
            @change="handleFileInput"
            hidden
          />
          <span class="btn btn-primary">Выбрать файл</span>
        </label>
      </div>
    </div>

    <!-- File Selected State -->
    <div v-else-if="!isProcessing && !isComplete" class="preview-section">
      <div class="file-preview">
        <div class="file-icon">📄</div>
        <div class="file-info">
          <h3>{{ file.name }}</h3>
          <p>{{ (file.size / 1024 / 1024).toFixed(2) }} МБ</p>
        </div>
        <button class="btn btn-ghost btn-sm" @click="file = null">
          Удалить
        </button>
      </div>

      <div class="format-options">
        <h3>Параметры форматирования</h3>
        <p class="options-note">Будут применены стандартные требования ГОСТ</p>
        
        <div class="options-grid">
          <div class="option-item">
            <span class="option-label">Поля</span>
            <span class="option-value">30-20-20-15 мм</span>
          </div>
          <div class="option-item">
            <span class="option-label">Шрифт</span>
            <span class="option-value">Times New Roman 14pt</span>
          </div>
          <div class="option-item">
            <span class="option-label">Интервал</span>
            <span class="option-value">1.5</span>
          </div>
          <div class="option-item">
            <span class="option-label">Отступ</span>
            <span class="option-value">1.25 см</span>
          </div>
        </div>
      </div>

      <div class="action-section">
        <button class="btn btn-primary btn-lg" @click="processDocument">
          Форматировать документ
        </button>
      </div>
    </div>

    <!-- Processing State -->
    <div v-else-if="isProcessing" class="processing-section">
      <div class="processing-animation">
        <div class="spinner"></div>
      </div>
      <h2>Форматируем документ...</h2>
      <p>Это займёт несколько секунд</p>
      
      <div class="progress-steps">
        <div class="progress-step completed">
          <span class="step-icon">✓</span>
          <span>Загрузка файла</span>
        </div>
        <div class="progress-step active">
          <span class="step-icon">⏳</span>
          <span>Применение стилей</span>
        </div>
        <div class="progress-step">
          <span class="step-icon">○</span>
          <span>Генерация документа</span>
        </div>
      </div>
    </div>

    <!-- Complete State -->
    <div v-else-if="isComplete" class="complete-section">
      <div class="success-icon">✅</div>
      <h2>Документ готов!</h2>
      <p>Ваш документ успешно отформатирован по ГОСТ</p>
      
      <div class="result-actions">
        <button 
          class="btn btn-primary btn-lg" 
          @click="downloadResult"
          :disabled="isDownloading"
        >
          {{ isDownloading ? 'Скачивание...' : 'Скачать документ' }}
        </button>
        <button class="btn btn-ghost" @click="resetEditor">
          Форматировать другой документ
        </button>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="error-toast">
      {{ error }}
      <button @click="error = null" class="error-close">×</button>
    </div>
  </div>
</template>

<style scoped>
.editor-view {
  max-width: 800px;
  margin: 0 auto;
}

/* Upload Section */
.upload-section {
  padding: 2rem 0;
}

.upload-zone {
  border: 2px dashed var(--color-border);
  border-radius: 1rem;
  padding: 4rem 2rem;
  text-align: center;
  transition: all 0.2s;
  cursor: pointer;
}

.upload-zone.dragging {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}

.upload-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.upload-zone h2 {
  margin-bottom: 0.5rem;
}

.upload-zone p {
  color: var(--color-text-secondary);
}

.upload-formats {
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.upload-button {
  cursor: pointer;
}

/* Preview Section */
.preview-section {
  padding: 2rem 0;
}

.file-preview {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  margin-bottom: 2rem;
}

.file-icon {
  font-size: 2.5rem;
}

.file-info {
  flex: 1;
}

.file-info h3 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
}

.file-info p {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.format-options {
  padding: 1.5rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  margin-bottom: 2rem;
}

.format-options h3 {
  margin-bottom: 0.25rem;
}

.options-note {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.option-item {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background: var(--color-bg-secondary);
  border-radius: 0.5rem;
}

.option-label {
  color: var(--color-text-secondary);
}

.option-value {
  font-weight: 500;
}

.action-section {
  text-align: center;
}

/* Processing Section */
.processing-section {
  padding: 4rem 2rem;
  text-align: center;
}

.processing-animation {
  margin-bottom: 2rem;
}

.spinner {
  width: 4rem;
  height: 4rem;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  margin: 0 auto;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.processing-section h2 {
  margin-bottom: 0.5rem;
}

.processing-section p {
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
}

.progress-steps {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 300px;
  margin: 0 auto;
}

.progress-step {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: var(--color-bg);
  border-radius: 0.5rem;
  font-size: 0.9rem;
}

.progress-step.completed {
  color: var(--color-success);
}

.progress-step.active {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}

.step-icon {
  width: 1.5rem;
  text-align: center;
}

/* Complete Section */
.complete-section {
  padding: 4rem 2rem;
  text-align: center;
}

.success-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.complete-section h2 {
  margin-bottom: 0.5rem;
}

.complete-section p {
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
}

.result-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

/* Error Toast */
.error-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-error);
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}

.error-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

/* Mobile Styles */
@media (max-width: 768px) {
  .editor-view {
    padding: 0 1rem;
  }

  .upload-section {
    padding: 1rem 0;
  }

  .upload-zone {
    padding: 2rem 1rem;
  }

  .upload-icon {
    font-size: 3rem;
  }

  .upload-zone h2 {
    font-size: 1.25rem;
  }

  .upload-zone p {
    font-size: 0.875rem;
  }

  .preview-section {
    padding: 1rem 0;
  }

  .file-preview {
    flex-wrap: wrap;
    padding: 1rem;
    gap: 0.75rem;
  }

  .file-icon {
    font-size: 2rem;
  }

  .file-info {
    flex: 1;
    min-width: 0;
  }

  .file-info h3 {
    font-size: 0.875rem;
    word-break: break-all;
  }

  .format-options {
    padding: 1rem;
  }

  .format-options h3 {
    font-size: 1rem;
  }

  .options-grid {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .option-item {
    padding: 0.625rem 0.75rem;
    font-size: 0.875rem;
  }

  .processing-section {
    padding: 2rem 1rem;
  }

  .processing-section h2 {
    font-size: 1.25rem;
  }

  .progress-steps {
    max-width: 100%;
  }

  .complete-section {
    padding: 2rem 1rem;
  }

  .complete-section h2 {
    font-size: 1.25rem;
  }

  .success-icon {
    font-size: 3rem;
  }

  .result-actions {
    width: 100%;
  }

  .result-actions .btn {
    width: 100%;
  }

  .error-toast {
    left: 1rem;
    right: 1rem;
    transform: none;
    bottom: 1rem;
  }
}

@media (max-width: 480px) {
  .upload-zone {
    padding: 1.5rem 1rem;
  }

  .upload-icon {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .upload-zone h2 {
    font-size: 1.1rem;
  }
}
</style>
