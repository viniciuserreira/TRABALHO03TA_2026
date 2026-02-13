import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

const produtos = []

app.get('/api/produtos', (req, res) => {
    res.json(produtos)
})

app.post('/api/produtos', (req, res) => {
    const { nome, preco, categoria, descricao } = req.body || {}

    if (!nome || !preco || !categoria || !descricao) {
        return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' })
    }

    const produto = {
        nome,
        preco,
        categoria,
        descricao
    }

    produtos.push(produto)
    return res.status(201).json(produto)
})

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})
