const form = document.getElementById('produto-form')

form.addEventListener('submit', async (event) => {
  event.preventDefault()

  const produto = {
    nome: form.nome.value.trim(),
    preco: Number(form.preco.value),
    categoria: form.categoria.value.trim(),
    descricao: form.descricao.value.trim()
  }

  try {
    const response = await fetch('http://localhost:3000/api/produtos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(produto)
    })

    if (!response.ok) {
      throw new Error('Erro ao cadastrar produto')
    }

    alert('✅ Produto cadastrado com sucesso!')
    form.reset()

  } catch (error) {
    console.error(error)
    alert('❌ Falha ao conectar com a API')
  }
})
