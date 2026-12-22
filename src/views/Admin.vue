<template>
  <div class="container admin-page">
    <h1 class="page-title">Панель администратора</h1>

    <div class="tabs">
      <button :class="{ active: tab === 'parts' }" @click="tab = 'parts'">Каталог запчастей</button>
      <button :class="{ active: tab === 'orders' }" @click="tab = 'orders'">Заявки на запись</button>
    </div>

    <!-- Каталог -->
    <div v-if="tab === 'parts'">
      <div class="toolbar">
        <input v-model="search" placeholder="Найти по названию или артикулу..." />
        <button class="btn btn-orange" @click="addPart">+ Добавить запчасть</button>
      </div>

      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Наименование</th>
            <th>Артикул</th>
            <th>Цена</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in filteredParts" :key="p.id">
            <td>{{ p.id }}</td>
            <td>{{ p.name }}</td>
            <td>{{ p.article }}</td>
            <td>{{ p.price }}</td>
            <td>{{ p.status }}</td>
            <td class="actions">
              <button class="btn btn-outline" @click="editPart(p)">Редактировать</button>
              <button class="btn btn-danger" @click="deletePart(p.id)">Удалить</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="filteredParts.length === 0" class="empty">Ничего не найдено.</p>
    </div>

    <!-- Заявки -->
    <div v-if="tab === 'orders'">
      <table class="admin-table">
        <thead>
          <tr>
            <th>№</th>
            <th>Клиент</th>
            <th>Услуга</th>
            <th>Дата</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in orders" :key="o.id">
            <td>{{ o.id }}</td>
            <td>{{ o.phone }}</td>
            <td>{{ o.service }}</td>
            <td>{{ o.date }}</td>
            <td>{{ o.status }}</td>
            <td class="actions">
              <button class="btn btn-outline" @click="changeStatus(o)">Изменить статус</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="orders.length === 0" class="empty">Заявок пока нет.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const tab = ref('parts')
const search = ref('')
const parts = ref([])
const orders = ref([])

async function loadParts() {
  try {
    const res = await fetch('http://localhost:3000/api/parts')
    parts.value = await res.json()
  } catch (err) {
    console.error('Ошибка загрузки запчастей:', err)
  }
}

async function loadOrders() {
  try {
    const res = await fetch('http://localhost:3000/api/orders')
    orders.value = await res.json()
  } catch (err) {
    console.error('Ошибка загрузки заявок:', err)
  }
}

onMounted(() => {
  loadParts()
  loadOrders()
})

const filteredParts = computed(() => {
  const s = search.value.trim().toLowerCase()
  if (!s) return parts.value
  return parts.value.filter(p =>
    (p.name && p.name.toLowerCase().includes(s)) ||
    (p.article && p.article.toLowerCase().includes(s))
  )
})

async function addPart() {
  const name = prompt('Наименование запчасти:')
  if (!name) return
  const article = prompt('Артикул:') || '—'
  const price = prompt('Цена:') || '—'
  const status = prompt('Статус (В наличии / Под заказ):') || 'В наличии'
  const vin = prompt('VIN (необязательно):') || ''
  const image = prompt('Путь к картинке (например, /maslynifilter.png):') || '/maslynifilter.png'

  await fetch('http://localhost:3000/api/parts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, article, vin, price, status, image })
  })
  await loadParts()
}

async function editPart(p) {
  const name = prompt('Новое наименование:', p.name)
  if (name === null) return
  const price = prompt('Новая цена:', p.price)
  if (price === null) return
  const status = prompt('Статус:', p.status)
  if (status === null) return

  await fetch(`http://localhost:3000/api/parts/${p.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, article: p.article, vin: p.vin, price, status, image: p.image })
  })
  await loadParts()
}

async function deletePart(id) {
  if (!confirm('Удалить запчасть из каталога?')) return
  await fetch(`http://localhost:3000/api/parts/${id}`, { method: 'DELETE' })
  await loadParts()
}

async function changeStatus(o) {
  const status = prompt('Новый статус (Новая / Подтверждена / Выполнена / Отменена):', o.status)
  if (status === null) return
  await fetch(`http://localhost:3000/api/orders/${o.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  })
  await loadOrders()
}
</script>

<style scoped>
.admin-page { margin: 40px auto 80px; }
.tabs { display: flex; gap: 10px; margin-bottom: 20px; }
.tabs button { padding: 10px 20px; border: 1.5px solid var(--orange); background: #fff; border-radius: 8px; font-weight: 600; cursor: pointer; font-family: inherit; }
.tabs button.active { background: var(--orange); color: #fff; }
.toolbar { display: flex; gap: 14px; margin-bottom: 16px; flex-wrap: wrap; }
.toolbar input { flex: 1; min-width: 220px; padding: 10px 14px; border: 1.5px solid var(--orange); border-radius: 8px; font-family: inherit; }
.admin-table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,.05); }
.admin-table th, .admin-table td { padding: 12px 14px; border-bottom: 1px solid #eee; text-align: left; font-size: 13px; }
.admin-table th { background: #f8f9fa; font-weight: 700; }
.admin-table small { color: #888; }
.actions { display: flex; gap: 8px; flex-wrap: wrap; }
.btn-danger { background: #dc3545; color: #fff; border: none; }
.btn-danger:hover { background: #b02a37; }
.empty { text-align: center; color: #888; margin-top: 20px; }
@media (max-width: 700px) {
  .admin-table { font-size: 12px; }
  .admin-table th, .admin-table td { padding: 8px 6px; }
}
</style>