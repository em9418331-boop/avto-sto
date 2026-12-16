<template>
  <div class="auth-page">
    <RouterLink to="/login" class="auth-logo">АВТО-СТО</RouterLink>
    <div class="auth-box">
      <h1>Регистрация</h1>
      <div class="field">
        <label>Имя и фамилия</label>
        <input v-model="name" type="text" placeholder="Введите имя и фамилию" />
      </div>
      <div class="field">
        <label>Электронная почта</label>
        <input v-model="email" type="email" placeholder="Введите почту" />
      </div>
      <div class="field">
        <label>Пароль</label>
        <input v-model="password" type="password" placeholder="Введите пароль" />
      </div>
      <p v-if="error" class="error">{{ error }}</p>
      <button class="btn-auth" @click="register">Создать аккаунт</button>
      <p class="auth-link">Уже есть аккаунт? <RouterLink to="/login">Войти</RouterLink></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth.js'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()
const auth = useAuthStore()

function register() {
  error.value = ''
  if (!name.value || !email.value || !password.value) {
    error.value = 'Заполните все поля'
    return
  }
  const res = auth.register(email.value, password.value)
  if (!res.ok) {
    error.value = res.error
    return
  }
  router.push('/login')
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)),
    url('/glavnay.png') center/cover no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 40px 20px;
}
.auth-logo { position: absolute; top: 20px; left: 24px; color: var(--orange); font-weight: 700; font-size: 15px; }
.auth-box { width: 100%; max-width: 340px; text-align: center; color: #fff; }
.auth-box h1 { font-size: 22px; margin-bottom: 26px; }
.field { text-align: left; margin-bottom: 16px; }
.field label { display: block; font-size: 12px; margin-bottom: 6px; color: #fff; }
.field input { width: 100%; padding: 12px 14px; border: 2px solid var(--orange); border-radius: 8px; background: transparent; color: #fff; font-family: inherit; font-size: 13px; outline: none; }
.field input::placeholder { color: #ccc; }
.btn-auth { width: 100%; background: var(--orange); color: #fff; border: none; border-radius: 8px; padding: 12px; font-weight: 700; font-size: 14px; cursor: pointer; margin-top: 6px; }
.btn-auth:hover { background: var(--orange-dark); }
.auth-link { font-size: 12px; margin-top: 18px; color: #ddd; }
.auth-link a { color: var(--orange); font-weight: 600; }
.error { color: #ff4d4d; font-size: 13px; margin-bottom: 10px; }
</style>