<template>
  <div class="container product-page">
    <div class="product-layout">
      <div class="product-image">
        <img :src="product.img" :alt="product.name" />
      </div>
      <div class="product-details">
        <h1>{{ product.name }}</h1>
        <p class="price">{{ product.price }}</p>
        <p class="status">✔ {{ product.status }}</p>
        <p class="compat"><strong>Совместимость:</strong> {{ product.compat }}</p>
        <p class="analogs"><strong>Аналоги:</strong> {{ product.analogs }}</p>
        <button class="btn btn-orange">Уточнить наличие в магазине</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const id = Number(route.params.id)

const all = [
  { id: 1, name: 'Масляный фильтр LADA Vesta', price: '450 ₽', status: 'В наличии', compat: 'LADA Vesta, Granta, Largus', analogs: 'MANN W 914/2, Bosch 0451103336', img: '/maslynifilter.png' },
  { id: 2, name: 'Тормозные колодки Toyota Camry', price: '3 200 ₽', status: 'В наличии', compat: 'Toyota Camry', analogs: 'TRW GDB3429, Brembo P83124', img: '/tormozniekolodki.png' },
  { id: 3, name: 'Газовый амортизатор LADA Granta', price: '1 300 ₽', status: 'Под заказ', compat: 'LADA Granta', analogs: 'KYB 341110, Monroe G16319', img: '/gazoviamortizator.png' },
  { id: 4, name: 'Свечи зажигания Kia Rio (4 шт.)', price: '1 550 ₽', status: 'В наличии', compat: 'Kia Rio', analogs: 'NGK LZKR6B-10E, Denso IXUH22', img: '/svechizas.png' }
]

const product = computed(() => all.find(p => p.id === id) || all[0])
</script>

<style scoped>
.product-page { margin: 40px auto 80px; }
.product-layout { display: flex; gap: 40px; background: #fff; padding: 30px; border-radius: 14px; box-shadow: 0 5px 15px rgba(0,0,0,.05); }
.product-image { flex: 1; }
.product-image img { width: 100%; border-radius: 10px; }
.product-details { flex: 1; }
.product-details h1 { font-size: 26px; margin-bottom: 12px; }
.price { font-size: 30px; font-weight: 700; margin-bottom: 10px; }
.status { color: #28a745; font-weight: 600; margin-bottom: 14px; }
.compat, .analogs { margin-bottom: 8px; font-size: 14px; }
.btn { margin-top: 16px; }
@media (max-width: 700px) { .product-layout { flex-direction: column; } }
</style>