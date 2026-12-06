const [, , file, label] = process.argv;
const r = require(require('path').resolve(file));
const c = r.categories, a = r.audits;
console.log(`${label}:`, Object.entries(c).map(([k, v]) => `${k}=${Math.round(v.score * 100)}`).join(' '),
  '| FCP', a['first-contentful-paint'].displayValue, '· LCP', a['largest-contentful-paint'].displayValue,
  '· TBT', a['total-blocking-time'].displayValue, '· CLS', a['cumulative-layout-shift'].displayValue,
  '· SI', a['speed-index'].displayValue);
for (const x of Object.values(a))
  if (x.score !== null && x.score < 0.9 && !['informative', 'notApplicable', 'manual'].includes(x.scoreDisplayMode))
    console.log('   -', x.id, x.displayValue || '');
