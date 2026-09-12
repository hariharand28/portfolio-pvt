const http = require('http');

http.get('http://localhost:3000/?skipIntro=1', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Received HTML, length:', data.length);
  });
});
