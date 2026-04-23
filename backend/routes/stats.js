const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM stats ORDER BY created_at DESC LIMIT 50');
  res.json(result.rows);
});

router.post('/', async (req, res) => {
  const { rssi, latency, clients } = req.body;
  await pool.query(
    'INSERT INTO stats (rssi, latency, clients) VALUES ($1,$2,$3)',
    [rssi, latency, clients]
  );
  res.sendStatus(200);
});

module.exports = router;