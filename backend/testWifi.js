const getWifiStats = require('./wifiCollector');

getWifiStats()
  .then(data => {
    console.log(data);
  })
  .catch(console.error);