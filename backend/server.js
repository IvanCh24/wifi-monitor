const express = require('express');
const cors = require('cors');
const statsRoutes = require('./routes/stats');
const generateReport = require('./report');

const app = express();

app.use(cors());
app.use(express.json());

// API для статистики
app.use('/stats', statsRoutes);

// API для генерации отчёта
app.get('/report', async (req, res) => {
  try {
    await generateReport();
    res.send('Report generated successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error generating report');
  }
});

// запуск сервера
app.listen(3001, () => {
  console.log('Server running on port 3001');
});