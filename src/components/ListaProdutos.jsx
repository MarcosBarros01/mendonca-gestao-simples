import React, { useState } from 'react'

export default function ListaProdutos({produtos,onVenda}){
  const [qtdMap, setQtdMap] = useState({})
  function setQtd(id, v){ setQtdMap(prev=>({...prev,[id]:v})) }
  function vender(id){ const qtd = Number(qtdMap[id]||1); if(qtd<=0) return alert('Quantidade inválida'); onVenda(id,qtd); }

  return (
    <div className="card">
      <h3>Produtos</h3>
      <div className="lista">
        {produtos.length===0 && <p>Nenhum produto cadastrado.</p>}
        {produtos.map(p=> (
          <div className="prod" key={p.id}>
            <div>
              <div style={{fontWeight:600}}>{p.nome}</div>
              <div className="small">Qtd: {p.quantidade} • Ponto: {p.pontoDePedido||0} {p.validade? '• Val: '+p.validade : ''}</div>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              <input className="input" type="number" min="1" value={qtdMap[p.id]||1} onChange={e=>setQtd(p.id,e.target.value)} style={{width:72}} />
              <button className="btn" onClick={()=>vender(p.id)}>Vender</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
