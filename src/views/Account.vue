<template>
  <div class="container">
    <!-- Если НЕ авторизован -->
    <div v-if="!isAuth" class="not-auth">
      <h1 class="page-title">Личный кабинет</h1>
      <div class="not-auth-box">
        <h3>Вы не авторизованы</h3>
        <p>Чтобы просмотреть личный кабинет, войдите в аккаунт или зарегистрируйтесь.</p>
        <div class="not-auth-btns">
          <RouterLink to="/login" class="btn btn-orange">Войти</RouterLink>
          <RouterLink to="/register" class="btn btn-outline">Зарегистрироваться</RouterLink>
        </div>
      </div>
    </div>

    <!-- Если авторизован -->
    <div v-else>
      <h1 class="page-title">Личный кабинет</h1>

      <div class="history-box">
        <h2>История записей</h2>
        <table>
          <thead>
            <tr><th>Дата</th><th>Услуга</th><th>Статус</th></tr>
          </thead>
          <tbody>
            <tr><td>07.12.2026</td><td>Замена масла</td><td>Успешно</td></tr>
            <tr><td>06.12.2026</td><td>Полная мойка</td><td>Успешно</td></tr>
          </tbody>
        </table>
      </div>

      <h2 class="page-title">Мой профиль</h2>
      <form class="profile-form" @submit.prevent>
        <div class="field"><label>ФИО</label><input value="Михайлова Елизавета Викторовна" /></div>
        <div class="row">
          <div class="field"><label>Телефон</label><input value="+7 (919) 466-35-69" /></div>
          <div class="field"><label>Email</label><input value="+7 (919) 466-35-69" /></div>
        </div>
        <div class="row">
          <div class="field"><label>Мой авто</label><input value="Lada Vesta" /></div>
          <div class="field"><label>VIN-код</label><input value="XHGKC89NC583" /></div>
        </div>
        <button class="btn btn-orange">Сохранить изменения</button>
      </form>

      <div class="logout-wrap">
        <button class="btn btn-outline logout-btn" @click="logout">Выйти из аккаунта</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth.js'

const router = useRouter()
const auth = useAuthStore()

// Реактивная проверка входа (обновляется сразу после login/logout)
const isAuth = computed(() => auth.isAuth)

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.not-auth-box {
  max-width: 480px;
  margin: 60px auto;
  background: #fff;
  border: 2px solid var(--orange);
  border-radius: 14px;
  padding: 34px 28px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0,0,0,.06);
}
.not-auth-box h3 { font-size: 20px; margin-bottom: 10px; }
.not-auth-box p { font-size: 14px; color: #666; margin-bottom: 22px; }
.not-auth-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

.history-box { max-width: 480px; margin: 0 auto 30px; border: 2px solid var(--orange); border-radius: 14px; padding: 18px 22px; text-align: center; }
.history-box h2 { font-size: 15px; margin-bottom: 12px; }
.history-box table { width: 100%; border-collapse: collapse; font-size: 12px; }
.history-box th, .history-box td { padding: 8px 6px; border-bottom: 1px solid #eee; }
.history-box th { font-weight: 700; }

.profile-form { max-width: 560px; margin: 0 auto 30px; display: flex; flex-direction: column; gap: 16px; }
.profile-form .row { display: flex; gap: 20px; }
.field { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 12px; font-weight: 700; }
.field input { padding: 10px 14px; border: 1.5px solid var(--orange); border-radius: 8px; font-family: inherit; font-size: 13px; outline: none; }
.profile-form .btn { align-self: center; padding: 10px 26px; }

.logout-wrap { text-align: center; margin-bottom: 60px; }
.logout-btn { padding: 10px 26px; }

@media (max-width: 480px) {
  .profile-form .row { flex-direction: column; }
}
</style>