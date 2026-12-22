<template>
  <div class="container">
    <h1 class="page-title">Услуги автомойки</h1>
    <div class="services-row">
      <div class="service-card" v-for="s in services" :key="s.title">
        <h3>{{ s.title }}</h3>
        <p>{{ s.desc }}</p>
        <span class="price">{{ s.price }}</span>
      </div>
    </div>

    <h2 class="page-title">Запись</h2>
    <div class="discount">Постоянным клиентам скидка 10%</div>

    <form class="booking-form" @submit.prevent="submit">
      <input v-model="name" type="text" placeholder="Ваше имя" />
      <input v-model="phone" type="tel" placeholder="Телефон" />
      <input v-model="car" type="text" placeholder="Марка авто" />
      <input v-model="service" type="text" placeholder="Услуга" />
      <input v-model="date" type="date" placeholder="Дата" />
      <button class="btn btn-orange" type="submit">Подтвердить запись</button>
    </form>
    <p v-if="message" class="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const services = [
  { title: 'Экспресс-мойка кузова', desc: 'Бесконтактная мойка, сушка (~15 мин)', price: 'От 350 р' },
  { title: 'Мойка + химчистка', desc: 'Глубокая чистка сидений и панели (~2 ч)', price: 'От 5500 р' },
  { title: 'Комплексная мойка', desc: 'Кузов + коврики + сушка (~30 мин)', price: 'От 650 р' }
]

const name = ref('')
const phone = ref('')
const car = ref('')
const service = ref('')
const date = ref('')
const message = ref('')

async function submit() {
  message.value = ''
  if (!name.value || !phone.value || !service.value || !date.value) {
    message.value = 'Заполните обязательные поля'
    return
  }
  try {
    const res = await fetch('http://localhost:3000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: null,
        service: 'Мойка: ' + service.value + (car.value ? ' (' + car.value + ')' : ''),
        date: date.value,
        phone: phone.value
      })
    })
    if (res.ok) {
      message.value = 'Заявка отправлена!'
      name.value = ''
      phone.value = ''
      car.value = ''
      service.value = ''
      date.value = ''
    } else {
      message.value = 'Ошибка при отправке'
    }
  } catch (err) {
    message.value = 'Сервер недоступен'
  }
}
</script>

<style scoped>
.services-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px; }
.service-card { background: #fff; border: 1.5px solid var(--orange); border-radius: 14px; padding: 14px; text-align: center; min-height: 130px; display: flex; flex-direction: column; justify-content: space-between; }
.service-card h3 { font-size: 14px; }
.service-card p { font-size: 11px; color: var(--muted); }
.service-card .price { font-size: 12px; font-weight: 700; }
.discount { background: var(--orange); color: #fff; text-align: center; font-weight: 700; font-size: 15px; border-radius: 8px; padding: 10px; max-width: 460px; margin: 0 auto 18px; }
.booking-form { max-width: 460px; margin: 0 auto 60px; display: flex; flex-direction: column; gap: 16px; }
.booking-form input { padding: 12px 16px; border: 1.5px solid var(--orange); border-radius: 8px; font-family: inherit; font-size: 14px; outline: none; }
.booking-form .btn { align-self: center; padding: 10px 30px; }
.message { text-align: center; color: #28a745; font-weight: 600; margin-bottom: 40px; }
@media (max-width: 700px) { .services-row { grid-template-columns: 1fr; } }
</style>