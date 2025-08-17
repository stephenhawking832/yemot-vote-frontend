<!-- src/App.vue -->

<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div id="app-container" dir="rtl">
    <header>
      <nav class="navbar">
        <div class="navbar-brand">אפליקציית הצבעה</div>
        <div class="nav-links">
          <RouterLink to="/voters/add">הוספת מצביע</RouterLink>
          <!-- Note: The link below is a placeholder. -->
          <RouterLink to="/events/1/candidates">הצג מועמדים (אירוע 1)</RouterLink>
          <RouterLink to="/results">הצג תוצאות</RouterLink>
        </div>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* Scoped styles remain largely the same, but RTL is handled by the dir attribute */
#app-container {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #2c3e50;
  padding: 1rem 2rem;
  color: white;
}
.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}
.nav-links a {
  color: white;
  text-decoration: none;
  margin-right: 1.5rem; /* Changed from margin-left for RTL */
  margin-left: 0;
  font-size: 1.1rem;
}
.nav-links a.router-link-exact-active {
  color: #42b983;
  font-weight: bold;
}
main {
  padding: 2rem;
}
</style>