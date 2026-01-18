<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="auth-layout">
    <div class="auth-container">
      <div class="auth-brand">
        <RouterLink to="/" class="logo">GOSTer</RouterLink>
      </div>
      <div class="auth-content">
        <RouterView />
      </div>
    </div>
    <div class="auth-decoration">
      <!-- Декоративная панель справа -->
      <div class="decoration-content">
        <h2>Форматируй ВКР по ГОСТ за минуты</h2>
        <p>Загрузи документ — получи готовую работу</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.auth-container {
  display: flex;
  flex-direction: column;
  padding: 2rem;
}

.auth-brand {
  margin-bottom: 3rem;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
}

.auth-content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-decoration {
  background: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.decoration-content {
  text-align: center;
  color: white;
}

.decoration-content h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.decoration-content p {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .auth-layout {
    grid-template-columns: 1fr;
  }
  
  .auth-decoration {
    display: none;
  }
}
</style>
