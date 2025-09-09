<template>
  <div id="app">
    <Header @toggle-sidebar="sidebarOpen = !sidebarOpen" />
    <Sidebar :isOpen="sidebarOpen" @close="sidebarOpen = false" />
    <div v-if="sidebarOpen" class="sidebar-overlay" @click="sidebarOpen = false"></div>
    <main class="main-content">
      <ProductPage />
    </main>
  </div>
</template>

<script>
import { ref } from 'vue'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.jsx'
import ProductPage from './components/ProductPage.jsx'

export default {
  name: 'App',
  components: {
    Header,
    Sidebar,
    ProductPage
  },
  setup() {
    const sidebarOpen = ref(false)
    
    return {
      sidebarOpen
    }
  }
}
</script>

<style lang="scss">
.sidebar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

.main-content {
  padding-top: 80px;
}
</style>
