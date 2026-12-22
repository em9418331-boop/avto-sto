<template>
  <section class="hero">
    <div class="container hero-content">
      <h1>Запчасти и сервис для вашего авто</h1>
      <p>Широкий ассортимент, точный подбор по VIN и современный автосервис на одной площадке.</p>
      <div class="hero-btns">
        <RouterLink to="/catalog" class="btn btn-orange">Перейти в каталог</RouterLink>
        <RouterLink to="/service" class="btn btn-orange">Записаться на ремонт</RouterLink>
      </div>
    </div>
  </section>

  <section class="container">
    <div class="services-grid">
      <div class="service-card">
        <div class="service-img"><img src="/avtoservis.png" alt="Автосервис"></div>
        <h3>Автосервис</h3>
        <p>Ремонт подвески, диагностика, замена масла и шиномонтаж на современном оборудовании.</p>
        <RouterLink to="/service" class="btn btn-outline">Записаться</RouterLink>
      </div>
      <div class="service-card">
        <div class="service-img"><img src="/avtomagazin.png" alt="Автомагазин"></div>
        <h3>Автомагазин</h3>
        <p>Более 12 000 артикулов в наличии. Подбор оригинальных деталей и аналогов.</p>
        <RouterLink to="/catalog" class="btn btn-outline">В каталог</RouterLink>
      </div>
      <div class="service-card">
        <div class="service-img"><img src="/avtomoika.png" alt="Автомойка"></div>
        <h3>Автомойка</h3>
        <p>Бесконтактная мойка и химчистка салона. Пропускная способность до 20 авто в день.</p>
        <RouterLink to="/wash" class="btn btn-outline">Записаться</RouterLink>
      </div>
    </div>
  </section>

  <section class="container">
    <h2 class="page-title">Популярные запчасти</h2>
    <div class="popular-grid">
      <div class="product-card" v-for="p in popular" :key="p.id">
        <div class="product-img"><img :src="p.img" :alt="p.name"></div>
        <div class="product-info">
          <div class="product-name">{{ p.name }}</div>
          <div class="product-bottom">
            <span class="price">{{ p.price }}</span>
            <span class="status">{{ p.status }}</span>
          </div>
          <button class="btn btn-orange" style="width:100%" @click="buy(p.id)">Купить</button>
        </div>
      </div>
    </div>
  </section>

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
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showAuthModal = ref(false)

function buy(id) {
  if (localStorage.getItem('auth') === 'true') {
    router.push(`/product/${id}`)
  } else {
    showAuthModal.value = true
  }
}

const popular = [
  { id: 1, name: 'Масляный фильтр LADA Vesta', price: '450 ₽', status: 'В наличии', img: '/maslynifilter.png' },
  { id: 2, name: 'Тормозные колодки Toyota Camry', price: '3 200 ₽', status: 'В наличии', img: '/tormozniekolodki.png' },
  { id: 3, name: 'Газовый амортизатор LADA Granta', price: '1 300 ₽', status: 'Под заказ', img: '/gazoviamortizator.png' },
  { id: 4, name: 'Свечи зажигания Kia Rio (4 шт.)', price: '1 550 ₽', status: 'В наличии', img: '/svechiza.png' }
]
</script>

<style scoped>
.hero { min-height: 1020px; display: flex; align-items: center; justify-content: center; background: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url('/glavnay.png') center/cover no-repeat; color: #fff; text-align: center; padding: 40px 0; }
.hero-content h1 { font-size: 32px; margin-bottom: 10px; }
.hero-content p { font-size: 14px; max-width: 520px; margin: 0 auto 22px; color: #eee; }
.hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
.services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 40px; position: relative; z-index: 2; }
.service-card { background: #fff; border: 2px solid var(--orange); border-radius: 14px; padding: 16px; text-align: center; box-shadow: 0 8px 20px rgba(0,0,0,.08); display: flex; flex-direction: column; gap: 8px; align-items: center; }
.service-img { height: 120px; width: 100%; overflow: hidden; border-radius: 10px; background: #eee; }
.service-img img { width: 100%; height: 100%; object-fit: cover; }
.service-card h3 { font-size: 15px; }
.service-card p { font-size: 11px; color: var(--muted); }
.popular-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 60px; }
.product-card { background: #fff; border: 1.5px solid var(--orange); border-radius: 14px; padding: 12px; }
.product-img { height: 110px; background: #eee; border-radius: 8px; overflow: hidden; margin-bottom: 10px; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.product-name { font-size: 12px; font-weight: 600; margin-bottom: 8px; min-height: 32px; }
.product-bottom { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
.price { font-size: 14px; font-weight: 700; }
.status { font-size: 10px; color: var(--muted); }

.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; z-index: 9999; }
.modal-box { background: #fff; border-radius: 14px; padding: 30px 28px; max-width: 420px; width: 90%; text-align: center; position: relative; box-shadow: 0 10px 40px rgba(0,0,0,.25); }
.modal-box h3 { font-size: 20px; margin-bottom: 10px; }
.modal-box p { font-size: 14px; color: #555; margin-bottom: 20px; }
.modal-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
.modal-close { position: absolute; top: 10px; right: 14px; background: none; border: none; font-size: 18px; cursor: pointer; color: #888; }

@media (max-width: 900px) { .services-grid { grid-template-columns: 1fr; } .popular-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .popular-grid { grid-template-columns: 1fr; } .hero-content h1 { font-size: 24px; } }
</style>