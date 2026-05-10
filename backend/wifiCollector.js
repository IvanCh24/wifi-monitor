const { exec } = require('child_process');

function parseValue(text, key) {
  const regex = new RegExp(`${key}\\s*:\\s*(.*)`);
  const match = text.match(regex);

  return match ? match[1].trim() : null;
}

function signalToRssi(signalPercent) {
  if (!signalPercent) return null;

  const percent = parseInt(signalPercent);

  return percent / 2 - 100;
}

function getPing() {
  return new Promise((resolve) => {
    exec('ping 8.8.8.8 -n 1', (error, stdout) => {

      if (error) {
        resolve(null);
        return;
      }

      const match = stdout.match(/time[=<]\s*(\d+)|время[=<]\s*(\d+)/i);

      resolve(match ? parseInt(match[1] || match[2]) : null);
    });
  });
}

async function getWifiStats() {

  return new Promise((resolve, reject) => {

    exec(
      'powershell -Command "netsh wlan show interfaces | Out-String"',
      async (error, stdout) => {

        if (error) {
          reject(error);
          return;
        }

        console.log(stdout);

        const ssid =
          parseValue(stdout, 'SSID') ||
          parseValue(stdout, 'Имя SSID');

        const signal =
          parseValue(stdout, 'Signal') ||
          parseValue(stdout, 'Сигнал');

        const rxRate =
          parseValue(stdout, 'Receive rate \\(Mbps\\)') ||
          parseValue(stdout, 'Скорость приема \\(Мбит/с\\)');

        const txRate =
          parseValue(stdout, 'Transmit rate \\(Mbps\\)') ||
          parseValue(stdout, 'Скорость передачи \\(Мбит/с\\)');

        const channel =
          parseValue(stdout, 'Channel') ||
          parseValue(stdout, 'Канал');

        const latency = await getPing();

        resolve({
          ssid,
          signal,
          rssi: signalToRssi(signal),
          rxRate,
          txRate,
          channel,
          latency
        });
      }
    );
  });
}

module.exports = getWifiStats;