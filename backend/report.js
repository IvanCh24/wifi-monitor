const fs = require('fs');
const pool = require('./db');

async function generateReport() {
  const result = await pool.query(
    'SELECT * FROM stats ORDER BY created_at DESC LIMIT 20'
  );

  const data = result.rows;

  const items = data.map(d =>
    `<li>RSSI: ${d.rssi}, Latency: ${d.latency}, Clients: ${d.clients}, Time: ${d.created_at}</li>`
  ).join('');

  const template = fs.readFileSync('./reports/template.html', 'utf8');

  const html = template.replace('{{data}}', items);

  fs.writeFileSync('./reports/report.html', html);

  console.log('Report generated');
}

// экспорт функции
module.exports = generateReport;