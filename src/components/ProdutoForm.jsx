import React, { useState } from 'react'

export default function ProdutoForm({onAdd}){
  const [nome,setNome]=useState('')
  const [quantidade,setQuantidade]=useState(1)
  const [ponto,setPonto]=useState(1)
  const [validade,setValidade]=useState('')

  function submit(e){
    e.preventDefault()
    if(!nome) return alert('Informe o nome do produto')
    onAdd({nome,quantidade:Number(quantidade),pontoDePedido:Number(ponto),validade})
    setNome('');setQuantidade(1);setPonto(1);setValidade('')
  }

  return (
    <div className="card">
      <h3>Adicionar produto</h3>
      <form onSubmit={submit}>
        <div className="row"><input className="input" placeholder="Nome" value={nome} onChange={e=>setNome(e.target.value)} /></div>
        <div className="row">
          <input className="input" type="number" min="0" value={quantidade} onChange={e=>setQuantidade(e.target.value)} />
          <input className="input" type="number" min="0" value={ponto} onChange={e=>setPonto(e.target.value)} />
        </div>
        <div className="row">
          <input className="input" type="date" value={validade} onChange={e=>setValidade(e.target.value)} />
          <button className="btn" type="submit">Adicionar</button>
        </div>
      </form>
      <p className="small">Ponto de pedido = alerta quando o estoque estiver igual ou abaixo deste valor.</p>
    </div>
  )
}
