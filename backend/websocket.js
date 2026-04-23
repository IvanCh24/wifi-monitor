const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3002 });

wss.on('connection', ws => {
  console.log('Client connected');
});

module.exports = wss;