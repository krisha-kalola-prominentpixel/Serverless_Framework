const serverless = require('serverless-http');
const express = require('express');
const { sequelize } = require('./src/models'); 
const bodyParser = require('body-parser');

const app = express()
app.use(bodyParser.json())

app.get('/health', (req, res) => res.json({ ok: true }));
app.post('/users', async (req, res) => {
  try {
    const user = await sequelize.models.User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
})


module.exports.handler = serverless(app);

