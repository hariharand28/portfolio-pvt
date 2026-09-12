const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const js = `
const out = [];
document.querySelectorAll('*').forEach(el => {
  const r = el.getBoundingClientRect();
  if (r.right > window.innerWidth + 1) {
    out.push({
      tag: el.tagName,
      id: el.id,
      cls: (el.className || '').toString().slice(0, 50),
      right: Math.round(r.right),
      width: Math.round(r.width)
    });
  }
});
console.log('OVERFLOW_ELEMENTS:', JSON.stringify(out.slice(0, 15)));
`;

const res = execSync(`"${chrome}" --headless --disable-gpu --window-size=390,844 --virtual-time-budget=3000 --run-all-compositor-stages-before-draw --dump-dom "http://localhost:3000/?skipIntro=1"`).toString();
console.log('Completed check');
