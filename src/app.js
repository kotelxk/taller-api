const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde la API del taller DevOps' });
});

app.get('/api/estado', (req, res) => {
  res.json({ estado: 'API funcionando correctamente' });
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
