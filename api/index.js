const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Node.js opérationnelle' });
});

app.get('/items', (req, res) => {
  res.json([{ id: 1, nom: 'Premier élément' }]);
});

app.post('/items', (req, res) => {
  const nouveau = req.body;
  res.status(201).json({ recu: nouveau });
});

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
