const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const fs = require('fs');

// We can inspect elements that overflow
const script = `
const docWidth = document.documentElement.offsetWidth;
const badEls = [];
document.querySelectorAll('*').forEach(el => {
  const r = el.getBoundingClientRect();
  if (r.right > docWidth + 1) {
    badEls.push({
      tag: el.tagName,
      id: el.id,
      className: el.className,
      right: r.right,
      width: r.width,
      docWidth
    });
  }
});
console.log(JSON.stringify(badEls.slice(0, 10), null, 2));
`;

fs.writeFileSync('scratch/eval_overflow.js', script);
console.log('Script written');
