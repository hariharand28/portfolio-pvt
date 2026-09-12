const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const res = execSync(`"${chrome}" --headless --disable-gpu --window-size=390,844 --virtual-time-budget=3000 --dump-dom "http://localhost:3000/?skipIntro=1"`).toString();

console.log('Dump DOM length:', res.length);
// Check if there are elements with fixed min-width or overflow
const minWidths = res.match(/min-w-\[[^\]]+\]/g);
console.log('min-w matches:', minWidths);
const fixedWidths = res.match(/w-\[[0-9]+px\]/g);
console.log('fixed w matches:', [...new Set(fixedWidths)].slice(0, 20));
