import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const produtos = []

app.get('/api/produtos', (req, res) => {
  res.json(produtos)
})

app.post('/api/produtos', (req, res) => {
  const { nome, preco, categoria, descricao } = req.body || {}

  if (!nome || preco == null || !categoria || !descricao) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' })
  }

  const produto = { nome, preco, categoria, descricao }
  produtos.push(produto)

  res.status(201).json(produto)
})

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`)
})
