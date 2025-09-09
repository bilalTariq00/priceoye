<template>
  <header class="header">
    <div class="header__left">
      <button class="header__trigger" @click="$emit('toggle-sidebar')">
        <span class="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      <div class="header__logo">
        <img 
          src="https://static.priceoye.pk/images/logo.svg" 
          alt="Priceoye Logo"
          class="logo-image"
        />
      </div>
    </div>
    
    <div class="header__center">
      <div class="search-bar">
        <input 
          type="text" 
          placeholder="Search..." 
          class="search-input"
        />
        <button class="search-mic">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
            <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  emits: ['toggle-sidebar']
}
</script>

<style lang="scss" scoped>
@import '@/styles/components/header.scss';
</style>
