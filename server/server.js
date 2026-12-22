import express from 'express'
import mysql from 'mysql2/promise'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const pool = mysql.createPool({
  host: 'localhost',
  user: 'avto_user',
  password: 'avto123',
  database: 'avto_sto',
  waitForConnections: true,
  connectionLimit: 10,
  allowPublicKeyRetrieval: true
})

// GET /api/parts — список запчастей
app.get('/api/parts', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM parts')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// POST /api/parts — добавить запчасть
app.post('/api/parts', async (req, res) => {
  const { name, article, vin, price, status, image } = req.body
  try {
    const [result] = await pool.query(
      'INSERT INTO parts (name, article, vin, price, status, image) VALUES (?, ?, ?, ?, ?, ?)',
      [name, article, vin, price, status, image]
    )
    res.json({ ok: true, id: result.insertId })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// PUT /api/parts/:id — редактировать запчасть
app.put('/api/parts/:id', async (req, res) => {
  const { id } = req.params
  const { name, article, vin, price, status, image } = req.body
  try {
    await pool.query(
      'UPDATE parts SET name = ?, article = ?, vin = ?, price = ?, status = ?, image = ? WHERE id = ?',
      [name, article, vin, price, status, image, id]
    )
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// DELETE /api/parts/:id — удалить запчасть
app.delete('/api/parts/:id', async (req, res) => {
  const { id } = req.params
  try {
    await pool.query('DELETE FROM parts WHERE id = ?', [id])
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// POST /api/register — регистрация
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body
  try {
    const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [email])
    if (exists.length) return res.status(400).json({ error: 'Пользователь с такой почтой уже существует' })
    const role = email === 'oksana_otinova@mail.ru' ? 'admin' : 'user'
    await pool.query('INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, password, role])
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// POST /api/login — вход
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password])
    if (!rows.length) return res.status(400).json({ error: 'Неверная почта или пароль' })
    res.json({ ok: true, role: rows[0].role, id: rows[0].id })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// GET /api/orders — список заявок
app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM orders')
    res.json(rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// POST /api/orders — создать заявку
app.post('/api/orders', async (req, res) => {
  const { user_id, service, date, phone } = req.body
  try {
    await pool.query('INSERT INTO orders (user_id, service, date, phone) VALUES (?, ?, ?, ?)', [user_id, service, date, phone])
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

// PUT /api/orders/:id — изменить статус заявки
app.put('/api/orders/:id', async (req, res) => {
  const { id } = req.params
  const { status } = req.body
  try {
    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id])
    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Ошибка БД' })
  }
})

app.listen(3000, () => console.log('Сервер БД запущен: http://localhost:3000'))