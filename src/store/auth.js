import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuth: localStorage.getItem('auth') === 'true'
  }),
  actions: {
    register(email, password) {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      if (users.find(u => u.email === email)) {
        return { ok: false, error: 'Пользователь с такой почтой уже существует' }
      }
      users.push({ email, password })
      localStorage.setItem('users', JSON.stringify(users))
      return { ok: true }
    },
    login(email, password) {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(u => u.email === email && u.password === password)
      if (!user) return { ok: false, error: 'Неверная почта или пароль' }
      this.isAuth = true
      localStorage.setItem('auth', 'true')
      return { ok: true }
    },
    logout() {
      this.isAuth = false
      localStorage.removeItem('auth')
    }
  }
})