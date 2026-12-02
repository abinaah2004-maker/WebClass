/* Week 14 browser smoke-test helper. Open tests.html for the manual checklist. */
(function(){
 'use strict';
 const checks=[
  ['React runtime available',()=>Boolean(window.React&&window.ReactDOM)],
  ['Exercise mount point exists',()=>Boolean(document.getElementById('lab'))],
  ['Page metadata exists',()=>document.title.includes('Week 14')]
 ];
 window.week14SmokeTests=checks.map(([name,test])=>({name,passed:Boolean(test())}));
})();