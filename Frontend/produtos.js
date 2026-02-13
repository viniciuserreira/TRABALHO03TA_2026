const container = document.getElementById('cards')

const renderCards = (produtos) => {
  if (!produtos.length) {
    container.innerHTML = '<p class="description">Nenhum produto cadastrado.</p>'
    return
  }

  container.innerHTML = produtos.map(produto => `
    <article class="card">
      <div class="card-head">
        <h3>${produto.nome}</h3>
        <span class="price">R$ ${Number(produto.preco).toFixed(2)}</span>
      </div>
      <p class="category">${produto.categoria}</p>
      <p class="description">${produto.descricao}</p>
    </article>
  `).join('')
}

const carregarProdutos = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/produtos')
    const produtos = await response.json()
    renderCards(produtos)
  } catch (error) {
    console.error(error)
    container.innerHTML = '<p class="description">Erro ao carregar produtos.</p>'
  }
}

carregarProdutos()
