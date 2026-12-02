/* Small page-integrity checks for the manual Week 14 review checklist. */
(() => {
  'use strict';
  const checks = [
    ['The Week 14 test page has a title', document.title.includes('Week 14')],
    ['The checklist contains test items', document.querySelectorAll('input[type="checkbox"]').length >= 10],
    ['The lab navigation link is present', Boolean(document.querySelector('a[href="index.html"]'))],
    ['The limitations note is visible', document.body.textContent.includes('JSONPlaceholder'))
  ];
  const report = document.createElement('section');
  report.innerHTML = '<h2>Page integrity checks</h2>';
  const list = document.createElement('ul');
  checks.forEach(([label, passed]) => {
    const item = document.createElement('li');
    item.textContent = (passed ? '✓ ' : '✗ ') + label;
    item.style.color = passed ? '#287a5c' : '#b84d4d';
    list.appendChild(item);
  });
  report.appendChild(list);
  document.body.insertBefore(report, document.body.querySelector('section'));
})();