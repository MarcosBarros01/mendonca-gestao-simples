import React, { useState, useEffect } from 'react'
import ProdutoForm from './components/ProdutoForm'
import ListaProdutos from './components/ListaProdutos'
import { initFirebase, fetchProductsRemote, saveProductsRemote } from './services/remote'

const STORAGE = 'mendonca_simples_v1'

export default function App(){
  const [produtos, setProdutos] = useState([])
  const [useRemote, setUseRemote] = useState(false)

  useEffect(()=>{
    // tentar carregar do Firebase se configurado
    initFirebase().then(ok=>{
      setUseRemote(ok)
      if(ok){
        fetchProductsRemote().then(list=>{ if(list) setProdutos(list) })
      } else {
        const raw = localStorage.getItem(STORAGE)
        if(raw) setProdutos(JSON.parse(raw))
      }
    })
  },[])

  useEffect(()=>{
    if(useRemote){ saveProductsRemote(produtos) }
    localStorage.setItem(STORAGE, JSON.stringify(produtos))
  },[produtos, useRemote])

  function adicionar(p){ setProdutos(prev=>[...prev, {...p, id: Date.now().toString()}]) }
  function vender(id, qtd){ setProdutos(prev=>prev.map(p=>p.id===id?{...p, quantidade: Math.max(0,p.quantidade - qtd)}:p)) }

  return (
    <div className="container">
      <header><h1>Mendonça Gestão - Simples</h1><p className="small">Sistema simples para controlar estoque e vendas</p></header>
      <main className="grid">
        <section>
          <ProdutoForm onAdd={adicionar} />
          <ListaProdutos produtos={produtos} onVenda={vender} />
        </section>
        <aside className="card">
          <h3>Resumo</h3>
          <p>Produtos cadastrados: <strong>{produtos.length}</strong></p>
          <p>Modo: {useRemote? 'Remoto (Firebase)' : 'Local (localStorage)'} </p>
          <ul>
            {produtos.filter(p=>p.quantidade<= (p.pontoDePedido||0)).map(p=>(<li key={p.id} style={{color:'red'}}>{p.nome} - estoque baixo ({p.quantidade})</li>))}
          </ul>
        </aside>
      </main>
    </div>
  )
}
