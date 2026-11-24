const express = require('express');
const path = require('path');
const db = require('./db');
const commandes = require('./commande');
const { isValidEmail } = require('./utils');

const app = express();
app.disable('x-powered-by');
const publicDir = path.join(__dirname, '..', 'public');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/users/:id', (req, res) => {
  const user = db.getUser(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(user);
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(publicDir, 'login.html'));
});

app.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = db.findUserByEmail(email);
  if (!user || password !== 'demo') {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  return res.sendFile(path.join(publicDir, 'dashboard.html'));
});

app.post('/commandes', (req, res) => {
  const { email, items } = req.body || {};
  if (!isValidEmail(email) || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Invalid payload' });
  }
  try {
    return res.status(201).json(commandes.create({ email, items }));
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.get('/commandes/:id', (req, res) => {
  const commande = db.getCommande(req.params.id);
  if (!commande) {
    return res.status(404).json({ error: 'Commande not found' });
  }
  return res.json(commande);
});

app.use(express.static(publicDir));

module.exports = app;
