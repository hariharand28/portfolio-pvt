const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = 'http://localhost:3000/?skipIntro=1';
const outPath = 'C:\\Users\\harih\\.gemini\\antigravity-ide\\brain\\0332c6dc-699c-4ee1-845e-e8d5e041419c\\snap_mobile.png';

execSync(`"${chrome}" --headless --disable-gpu --window-size=430,932 --virtual-time-budget=3000 --screenshot="${outPath}" "${htmlPath}"`);
console.log('Saved snap_mobile.png successfully');
