const { exec } = require('child_process');

exec(
  'chcp 65001 > nul && netsh wlan show interfaces',
  { encoding: 'utf8' },
  (error, stdout, stderr) => {

    if (error) {
      console.log(error);
      return;
    }

    console.log(stdout);
  }
);