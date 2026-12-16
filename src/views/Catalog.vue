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
        <div class="product-img"><img :src="p.img" :alt="p.name"></div>
        <div class="product-info">
          <div class="product-name">{{ p.name }}</div>
          <div class="article">Артикул: {{ p.article }}</div>
          <div class="product-bottom">
            <span class="price">{{ p.price }}</span>
            <span class="status">{{ p.status }}</span>
          </div>
          <RouterLink :to="`/product/${p.id}`" class="btn btn-orange" style="width:100%;display:block;text-align:center">Купить</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const vin = ref('')
const article = ref('')

const items = [
  { id: 1, name: 'Масляный фильтр LADA Vesta', article: '2108-1012005', vin: 'XTA211500', price: '450 ₽', status: 'В наличии', img: '/maslynifilter.png' },
  { id: 2, name: 'Тормозные колодки Toyota Camry', article: '04465-33090', vin: 'JTNBE40K', price: '3 200 ₽', status: 'В наличии', img: '/tormozniekolodki.png' },
  { id: 3, name: 'Газовый амортизатор LADA Granta', article: '2190-2915006', vin: 'XTA219000', price: '1 300 ₽', status: 'Под заказ', img: '/gazoviamortizator.png' },
  { id: 4, name: 'Свечи зажигания Kia Rio (4 шт.)', article: '18849-10010', vin: 'Z94CB41A', price: '1 550 ₽', status: 'В наличии', img: '/svechiza.png' },
  { id: 5, name: 'Воздушный фильтр LADA Vesta', article: '21129-1109010', vin: 'XTA211500', price: '650 ₽', status: 'В наличии', img: '/vozdusnifilter.png' },
  { id: 6, name: 'Топливный фильтр Kia Rio', article: '31112-1R000', vin: 'Z94CB41A', price: '1 200 ₽', status: 'В наличии', img: '/toplivnifilter.png' },
  { id: 7, name: 'Свеча зажигания Toyota Camry', article: '90919-01253', vin: 'JTNBE40K', price: '500 ₽', status: 'Под заказ', img: '/svechiza.png' },
  { id: 8, name: 'Ремень ГРМ Hyundai Solaris', article: '24312-2B000', vin: 'Z94CU41D', price: '1 800 ₽', status: 'В наличии', img: '/remengrm.png' },
  { id: 9, name: 'Тормозной диск Volkswagen Polo', article: '6R0-615-301', vin: 'XW8ZZZ61', price: '3 500 ₽', status: 'В наличии', img: '/tormoznoydisk.png' },
  { id: 10, name: 'Щетки стеклоочистителя LADA Granta', article: '2190-8201010', vin: 'XTA219000', price: '1 000 ₽', status: 'В наличии', img: '/chetki.png' },
  { id: 11, name: 'Аккумуляторная батарея УАЗ', article: '6СТ-60', vin: 'XTT316300', price: '6 500 ₽', status: 'Под заказ', img: '/akkymylytor.png' },
  { id: 12, name: 'Сцепление (комплект) Renault Logan', article: '7701477028', vin: 'X7LLSRAB', price: '4 200 ₽', status: 'В наличии', img: '/sceplenie.png' },
  { id: 13, name: 'Стойка стабилизатора Toyota Corolla', article: '48820-02050', vin: 'JTDBR32E', price: '900 ₽', status: 'В наличии', img: '/stoikastabilizatora.png' },
  { id: 14, name: 'Радиатор охлаждения Kia Sportage', article: '25310-3U000', vin: 'Z94CU41D', price: '7 200 ₽', status: 'В наличии', img: '/radiator.png' },
  { id: 15, name: 'Фара передняя Hyundai Creta', article: '92101-F0100', vin: 'Z94CU41D', price: '12 500 ₽', status: 'Под заказ', img: '/fara.png' },
  { id: 16, name: 'Глушитель LADA Niva', article: '2121-1203010', vin: 'XTA212100', price: '2 800 ₽', status: 'В наличии', img: '/glyshitel.png' }
]

const filtered = computed(() => {
  const v = vin.value.trim().toLowerCase()
  const a = article.value.trim().toLowerCase()
  return items.filter(i => {
    const matchVin = !v || i.vin.toLowerCase().includes(v)
    const matchArticle = !a || i.article.toLowerCase().includes(a)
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

@media (max-width: 900px) { .catalog-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 700px) { .catalog-grid { grid-template-columns: 1fr; } }
</style>