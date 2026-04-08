const express = require('express')
const cors = require('cors')
const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database('./db.sqlite')

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    quantidade INTEGER
  )`)
})

const app = express()
app.use(cors())
app.use(express.json())

app.get('/produtos', (req, res) => {
  db.all('SELECT * FROM produtos', (err, rows) => {
    res.json(rows)
  })
})

app.post('/produtos', (req, res) => {
  const { nome, quantidade } = req.body
  db.run(
    'INSERT INTO produtos (nome, quantidade) VALUES (?, ?)',
    [nome, quantidade],
    () => res.sendStatus(200)
  )
})

app.listen(3000, () => {
  console.log('🚀 API rodando em http://localhost:3000')
})