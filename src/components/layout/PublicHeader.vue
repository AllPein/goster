<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <header class="public-header">
    <div class="header-container">
      <RouterLink to="/" class="logo">GOSTer</RouterLink>
      
      <nav class="nav">
        <RouterLink to="/#features" class="nav-link">Возможности</RouterLink>
        <RouterLink to="/pricing" class="nav-link">Тарифы</RouterLink>
      </nav>

      <div class="header-actions">
        <template v-if="authStore.isAuthenticated">
          <RouterLink to="/app" class="btn btn-primary">В приложение</RouterLink>
        </template>
        <template v-else>
          <RouterLink to="/login" class="btn btn-ghost">Войти</RouterLink>
          <RouterLink to="/register" class="btn btn-primary">Начать бесплатно</RouterLink>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.public-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
}

.nav {
  display: flex;
  gap: 1.5rem;
}

.nav-link {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-link:hover {
  color: var(--color-text);
}

.header-actions {
  display: flex;
  gap: 0.75rem;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }
}
</style>
