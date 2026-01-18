<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="public-footer">
    <div class="footer-container">
      <div class="footer-brand">
        <RouterLink to="/" class="logo">GOSTer</RouterLink>
        <p class="footer-tagline">Форматирование ВКР по ГОСТ</p>
      </div>

      <div class="footer-links">
        <div class="footer-col">
          <h4>Продукт</h4>
          <RouterLink to="/#features">Возможности</RouterLink>
          <RouterLink to="/pricing">Тарифы</RouterLink>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; {{ new Date().getFullYear() }} Goster. Все права защищены.</p>
    </div>
  </footer>
</template>

<style scoped>
.public-footer {
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  padding: 3rem 0 1.5rem;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
}

.footer-tagline {
  margin-top: 0.5rem;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.footer-links {
  display: flex;
  justify-content: flex-end;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-col h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 0.25rem;
}

.footer-col a {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}

.footer-col a:hover {
  color: var(--color-primary);
}

.footer-bottom {
  max-width: 1200px;
  margin: 2rem auto 0;
  padding: 1.5rem 2rem 0;
  border-top: 1px solid var(--color-border);
}

.footer-bottom p {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
  }
  
  .footer-links {
    justify-content: flex-start;
  }
}
</style>
