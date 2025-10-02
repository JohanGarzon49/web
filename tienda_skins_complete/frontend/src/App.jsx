import React, { useEffect, useState } from 'react'

export default function App(){
  const [skins, setSkins] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(()=>{
    fetch('http://localhost:4000/api/skins')
      .then(r=>r.json())
      .then(data => { setSkins(data); setLoading(false) })
      .catch(()=> { setSkins([]); setLoading(false) })
  },[])
  return (
    <div className="container my-4">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <h1>Tienda de Skins</h1>
        <small className="text-muted">Demo · Johan</small>
      </header>
      {loading && <div> Cargando skins... </div>}
      <div className="row">
        {skins.map(s => (
          <div className="col-md-4 mb-3" key={s.id}>
            <div className="card h-100">
              <img src={s.image} className="card-img-top" alt={s.name} style={{height:180, objectFit:'cover'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{s.name}</h5>
                <p className="card-text text-secondary">{s.description}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <strong>${s.price}</strong>
                  <button className="btn btn-sm btn-primary" onClick={()=>alert('Función de compra simulada')}>Comprar</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
