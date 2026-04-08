import { useEffect, useState } from 'react'

export default function App() {
  const [produtos, setProdutos] = useState([])
  const [nome, setNome] = useState('')
  const [qtd, setQtd] = useState('')

  const carregar = () => {
    fetch('http://localhost:3000/produtos')
      .then(r => r.json())
      .then(setProdutos)
  }

  useEffect(() => {
    carregar()
  }, [])

  const adicionar = () => {
    fetch('http://localhost:3000/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, quantidade: qtd })
    }).then(() => {
      setNome('')
      setQtd('')
      carregar()
    })
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>📦 Sistema de Almoxarifado</h1>

      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <input placeholder="Quantidade" value={qtd} onChange={e => setQtd(e.target.value)} />
      <button onClick={adicionar}>Adicionar</button>

      <ul>
        {produtos.map(p => (
          <li key={p.id}>
            {p.nome} - {p.quantidade}
          </li>
        ))}
      </ul>
    </div>
  )
}