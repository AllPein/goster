<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div class="landing">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          Форматируй ВКР по ГОСТ<br />
          <span class="highlight">за минуты, не за дни</span>
        </h1>
        <p class="hero-description">
          Загрузи свою работу — получи документ, полностью соответствующий 
          требованиям ГОСТ. Поля, шрифты, интервалы, оглавление — всё автоматически.
        </p>
        <div class="hero-actions">
          <RouterLink to="/register" class="btn btn-primary btn-lg">
            Попробовать бесплатно
          </RouterLink>
          <RouterLink to="#features" class="btn btn-ghost btn-lg">
            Узнать больше
          </RouterLink>
        </div>
        <p class="hero-note">3 бесплатных документа • Без карты</p>
      </div>
      <div class="hero-visual">
        <!-- Placeholder для визуала/скриншота -->
        <div class="hero-mockup">
          <div class="mockup-window">
            <div class="mockup-header">
              <span class="mockup-dot"></span>
              <span class="mockup-dot"></span>
              <span class="mockup-dot"></span>
            </div>
            <div class="mockup-content">
              <div class="mockup-line wide"></div>
              <div class="mockup-line"></div>
              <div class="mockup-line"></div>
              <div class="mockup-line short"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features">
      <div class="section-header">
        <h2 class="section-title">Как это работает</h2>
        <p class="section-description">
          Три простых шага до идеально оформленной работы
        </p>
      </div>
      
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📤</div>
          <h3>1. Загрузите документ</h3>
          <p>Загрузите вашу работу в формате DOCX или PDF</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⚙️</div>
          <h3>2. Автоформатирование</h3>
          <p>Система автоматически применит все требования ГОСТ</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📥</div>
          <h3>3. Скачайте результат</h3>
          <p>Получите готовый документ, соответствующий всем стандартам</p>
        </div>
      </div>
    </section>

    <!-- What We Fix Section -->
    <section class="what-we-fix">
      <div class="section-header">
        <h2 class="section-title">Что форматируется автоматически</h2>
      </div>
      
      <div class="fix-grid">
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Поля документа (30-20-20-15 мм)</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Шрифт Times New Roman 14pt</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Межстрочный интервал 1.5</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Абзацный отступ 1.25 см</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Нумерация страниц</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Оформление заголовков</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Автоматическое оглавление</span>
        </div>
        <div class="fix-item">
          <span class="fix-check">✓</span>
          <span>Список литературы по ГОСТ</span>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="cta-content">
        <h2>Готовы сэкономить время?</h2>
        <p>Начните бесплатно прямо сейчас</p>
        <RouterLink 
          :to="authStore.isAuthenticated ? '/app' : '/register'" 
          class="btn btn-primary btn-lg"
        >
          {{ authStore.isAuthenticated ? 'В приложение' : 'Создать аккаунт' }}
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.landing {
  /* Переменные будут из глобальных стилей */
}

/* Hero */
.hero {
  min-height: calc(100vh - 80px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}

.highlight {
  color: var(--color-primary);
}

.hero-description {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.hero-note {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.hero-mockup {
  perspective: 1000px;
}

.mockup-window {
  background: var(--color-bg-secondary);
  border-radius: 0.75rem;
  border: 1px solid var(--color-border);
  overflow: hidden;
  transform: rotateY(-5deg) rotateX(5deg);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.mockup-header {
  background: var(--color-bg);
  padding: 0.75rem 1rem;
  display: flex;
  gap: 0.5rem;
  border-bottom: 1px solid var(--color-border);
}

.mockup-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: var(--color-border);
}

.mockup-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mockup-line {
  height: 1rem;
  background: var(--color-border);
  border-radius: 0.25rem;
  width: 80%;
}

.mockup-line.wide { width: 100%; }
.mockup-line.short { width: 60%; }

/* Features */
.features {
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.section-description {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.feature-card {
  padding: 2rem;
  background: var(--color-bg-secondary);
  border-radius: 1rem;
  border: 1px solid var(--color-border);
  text-align: center;
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  font-size: 1.25rem;
  margin-bottom: 0.75rem;
}

.feature-card p {
  color: var(--color-text-secondary);
}

/* What We Fix */
.what-we-fix {
  padding: 6rem 2rem;
  background: var(--color-bg-secondary);
}

.fix-grid {
  max-width: 800px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.fix-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--color-bg);
  border-radius: 0.5rem;
}

.fix-check {
  color: var(--color-success);
  font-weight: 700;
}

/* CTA */
.cta {
  padding: 6rem 2rem;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.cta-content p {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-visual {
    order: -1;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .fix-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
}
</style>
