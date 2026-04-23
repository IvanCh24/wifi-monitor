const axios = require('axios');

setInterval(async () => {
  const data = {
    rssi: -30 - Math.random() * 50,
    latency: Math.random() * 100,
    clients: Math.floor(Math.random() * 50)
  };

  await axios.post('http://localhost:3001/stats', data);
}, 2000);