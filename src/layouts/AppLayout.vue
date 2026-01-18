<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

const isSidebarOpen = ref(false)

function toggleSidebar() {
  isSidebarOpen.value = !isSidebarOpen.value
}

function closeSidebar() {
  isSidebarOpen.value = false
}
</script>

<template>
  <div class="app-layout">
    <!-- Mobile overlay -->
    <div 
      v-if="isSidebarOpen" 
      class="sidebar-overlay"
      @click="closeSidebar"
    ></div>
    
    <!-- Sidebar -->
    <AppSidebar 
      :class="{ open: isSidebarOpen }"
      @navigate="closeSidebar"
    />
    
    <div class="app-main-wrapper">
      <AppHeader @toggle-sidebar="toggleSidebar" />
      <main class="app-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 260px 1fr;
}

.app-main-wrapper {
  display: flex;
  flex-direction: column;
  background: var(--color-bg-secondary);
  min-width: 0;
}

.app-main {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .app-layout {
    grid-template-columns: 1fr;
  }

  .app-layout :deep(.app-sidebar) {
    position: fixed;
    left: -280px;
    top: 0;
    width: 280px;
    z-index: 1000;
    transition: left 0.3s ease;
  }

  .app-layout :deep(.app-sidebar.open) {
    left: 0;
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }

  .app-main {
    padding: 1rem;
  }
}
</style>
