<template>
  <header v-if="!isAuthPage" class="header">
    <div class="container header-inner">
      <RouterLink to="/" class="logo">АВТО-СТО</RouterLink>
      <nav class="main-nav" :class="{ open: menuOpen }">
        <RouterLink to="/catalog" @click="menuOpen=false">Каталог</RouterLink>
        <RouterLink to="/service" @click="menuOpen=false">Автосервис</RouterLink>
        <RouterLink to="/wash" @click="menuOpen=false">Автомойка</RouterLink>
        <RouterLink to="/about" @click="menuOpen=false">О компании</RouterLink>
        <RouterLink v-if="isAdmin" to="/admin" @click="menuOpen=false">Панель администратора</RouterLink>
      </nav>
      <RouterLink to="/account" class="cabinet" @click="menuOpen=false">Личный кабинет</RouterLink>
      <button class="menu-toggle" @click="menuOpen = !menuOpen">☰</button>
    </div>
  </header>

  <main><RouterView /></main>

  <footer v-if="!isAuthPage" class="footer">
    <div class="container footer-inner">
      <div>
        <h4>АВТО-СТО</h4>
        <p>Магазин, автосервис и<br>автомойка в одном месте.</p>
      </div>
      <div>
        <h4>Контакты</h4>
        <p>п.Кукуштан, Островского 4</p>
        <p>+7 (919) 453-17-80</p>
        <p>ПН-ВС: 09:00 - 19:00</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const menuOpen = ref(false)
const route = useRoute()
const isAuthPage = computed(() => route.path === '/login' || route.path === '/register')
const isAdmin = computed(() => localStorage.getItem('role') === 'admin')
</script>

<style scoped>
.header { background: var(--black); color: #fff; padding: 10px 0; position: relative; }
.header-inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.logo { color: var(--orange); font-weight: 700; font-size: 16px; }
.main-nav { display: flex; gap: 22px; font-size: 13px; }
.main-nav a { color: #fff; }
.main-nav a:hover, .main-nav a.router-link-active { color: var(--orange); }
.cabinet { font-size: 13px; font-weight: 600; }
.menu-toggle { display: none; background: none; border: none; color: #fff; font-size: 22px; cursor: pointer; }
.footer { background: #000; color: #fff; padding: 40px 0 50px; margin-top: 60px; }
.footer-inner { display: flex; justify-content: space-around; text-align: center; gap: 40px; }
.footer h4 { font-size: 16px; margin-bottom: 12px; }
.footer p { font-size: 13px; color: #ddd; line-height: 1.7; }
@media (max-width: 900px) {
  .menu-toggle { display: inline-flex; }
  .main-nav { display: none; position: absolute; top: 46px; left: 0; right: 0; background: var(--black); flex-direction: column; padding: 16px 20px; z-index: 100; }
  .main-nav.open { display: flex; }
  .cabinet { display: none; }
}
@media (max-width: 700px) { .footer-inner { flex-direction: column; gap: 24px; } }
</style>