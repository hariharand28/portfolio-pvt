const { execSync } = require('child_process');
const path = require('path');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const htmlPath = 'http://localhost:3000/images/profile/hariharan-tech-hover.gif';
const outPath = 'C:\\Users\\harih\\.gemini\\antigravity-ide\\brain\\0332c6dc-699c-4ee1-845e-e8d5e041419c\\gif_preview.png';

execSync(`"${chrome}" --headless --disable-gpu --window-size=500,500 --screenshot="${outPath}" "${htmlPath}"`);
console.log('Saved gif_preview.png successfully');
