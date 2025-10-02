const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

const skins = [
  { id: 1, name: 'Skin - Dragón Épico', price: 1000, description:'Armadura de dragón con brillo místico', image:'https://picsum.photos/seed/dragon/800/600' },
  { id: 2, name: 'Skin - Guerrero Nocturno', price: 750, description:'Estética oscura y sigilosa', image:'https://picsum.photos/seed/guerrero/800/600' },
  { id: 3, name: 'Skin - Neon Runner', price: 500, description:'Colores neón para carreras futuristas', image:'https://picsum.photos/seed/neon/800/600' },
  { id: 4, name: 'Skin - Cazador Solar', price: 650, description:'Tonalidades solares y efectos de luz', image:'https://picsum.photos/seed/solar/800/600' }
]

app.get('/api/skins', (req, res) => {
  res.json(skins)
})

app.get('/api/skins/:id', (req, res) => {
  const s = skins.find(x => x.id == req.params.id)
  if (!s) return res.status(404).json({ message: 'No encontrado' })
  res.json(s)
})

const PORT = process.env.PORT || 4000
app.listen(PORT, ()=> console.log('Backend running on port', PORT))
