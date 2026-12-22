<template>
  <div class="search-bar">
    <div class="container search-inner">
      <div class="search-item">
        <label>Поиск по VIN:</label>
        <input v-model="vin" placeholder="Например, XTA211500" />
      </div>
      <div class="search-item">
        <label>Поиск по артикулу:</label>
        <input v-model="article" placeholder="Например, 2108-1012005" />
      </div>
    </div>
  </div>

  <div class="container">
    <h1 class="page-title">Каталог</h1>
    <p v-if="filtered.length === 0" style="text-align:center; color:#888; margin-bottom:30px;">
      Ничего не найдено. Проверьте VIN или артикул.
    </p>
    <div class="catalog-grid">
      <div class="product-card" v-for="p in filtered" :key="p.id">
        <div class="product-img"><img :src="p.image" :alt="p.name"></div>
        <div class="product-info">
          <div class="product-name">{{ p.name }}</div>
          <div class="article">Артикул: {{ p.article }}</div>
          <div class="product-bottom">
            <span class="price">{{ p.price }}</span>
            <span class="status">{{ p.status }}</span>
          </div>
          <button class="btn btn-orange" style="width:100%" @click="buy(p.id)">Купить</button>
        </div>
      </div>
    </div>
  </div>

  <div v-if="showAuthModal" class="modal-overlay" @click.self="showAuthModal = false">
    <div class="modal-box">
      <button class="modal-close" @click="showAuthModal = false">✕</button>
      <h3>Требуется авторизация</h3>
      <p>Чтобы купить запчасть, нужно авторизоваться.</p>
      <div class="modal-btns">
        <RouterLink to="/login" class="btn btn-orange" @click="showAuthModal = false">Войти</RouterLink>
        <RouterLink to="/register" class="btn btn-outline" @click="showAuthModal = false">Зарегистрироваться</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const vin = ref('')
const article = ref('')
const showAuthModal = ref(false)
const items = ref([])

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/parts')
    items.value = await res.json()
  } catch (err) {
    console.error('Ошибка загрузки запчастей:', err)
  }
})

function buy(id) {
  if (localStorage.getItem('auth') === 'true') {
    router.push(`/product/${id}`)
  } else {
    showAuthModal.value = true
  }
}

const filtered = computed(() => {
  const v = vin.value.trim().toLowerCase()
  const a = article.value.trim().toLowerCase()
  return items.value.filter(i => {
    const matchVin = !v || (i.vin && i.vin.toLowerCase().includes(v))
    const matchArticle = !a || (i.article && i.article.toLowerCase().includes(a))
    return matchVin && matchArticle
  })
})
</script>

<style scoped>
.search-bar { background: var(--orange); padding: 10px 0; }
.search-inner { display: flex; gap: 40px; flex-wrap: wrap; }
.search-item { display: flex; align-items: center; gap: 8px; color: #fff; font-size: 13px; }
.search-item input { border: none; border-radius: 4px; padding: 4px 8px; width: 160px; height: 26px; font-family: inherit; }
.catalog-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 60px; }
.product-card { background: #fff; border: 1.5px solid var(--orange); border-radius: 14px; padding: 12px; }
.product-img { height: 110px; background: #eee; border-radius: 8px; overflow: hidden; margin-bottom: 10px; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.product-name { font-size: 12px; font-weight: 600; margin-bottom: 4px; min-height: 32px; }
.article { font-size: 10px; color: var(--muted); margin-bottom: 8px; }
.product-bottom { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
.price { font-size: 14px; font-weight: 700; }
.status { font-size: 10px; color: var(--muted); }
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; z-index: 9999; }
.modal-box { background: #fff; border-radius: 14px; padding: 30px 28px; max-width: 420px; width: 90%; text-align: center; position: relative; box-shadow: 0 10px 40px rgba(0,0,0,.25); }
.modal-box h3 { font-size: 20px; margin-bottom: 10px; }
.modal-box p { font-size: 14px; color: #555; margin-bottom: 20px; }
.modal-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.modal-close { position: absolute; top: 10px; right: 14px; background: none; border: none; font-size: 18px; cursor: pointer; color: #888; }
@media (max-width: 900px) { .catalog-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 700px) { .catalog-grid { grid-template-columns: 1fr; } }
</style>