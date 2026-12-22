import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuth: localStorage.getItem('auth') === 'true',
    role: localStorage.getItem('role') || ''
  }),
  actions: {
    async register(email, password) {
      const res = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) return { ok: false, error: data.error }
      return { ok: true }
    },
    async login(email, password) {
      const res = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (!res.ok) return { ok: false, error: data.error }
      this.isAuth = true
      this.role = data.role
      localStorage.setItem('auth', 'true')
      localStorage.setItem('role', data.role)
      return { ok: true }
    },
    logout() {
      this.isAuth = false
      this.role = ''
      localStorage.removeItem('auth')
      localStorage.removeItem('role')
    }
  }
})