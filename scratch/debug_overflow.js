const { execSync } = require('child_process');
const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const script = `
<script>
window.addEventListener('load', () => {
  setTimeout(() => {
    console.log('WINDOW_INNER_WIDTH=' + window.innerWidth);
    console.log('DOC_SCROLL_WIDTH=' + document.documentElement.scrollWidth);
    console.log('BODY_SCROLL_WIDTH=' + document.body.scrollWidth);
    document.querySelectorAll('*').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.right > window.innerWidth + 2) {
        console.log('OVERFLOW_TAG=' + el.tagName + ' ID=' + el.id + ' CLS=' + (el.className || '').toString().slice(0, 40) + ' RIGHT=' + Math.round(r.right) + ' W=' + Math.round(r.width));
      }
    });
  }, 1000);
});
</script>
`;

console.log('Ready to test');
