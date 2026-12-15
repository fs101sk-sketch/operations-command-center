(() => {
  'use strict';
  if (window.__OCC_SAFE_BOOTSTRAP_V7__) return;
  window.__OCC_SAFE_BOOTSTRAP_V7__ = true;
  function installUnitCards() {
    const deck = document.querySelector('.deck');
    if (!deck) return;
    const style = document.createElement('style');
    style.textContent = `
      .org > .resident-unit-stack { display:grid; grid-template-rows:minmax(min-content,1fr) minmax(min-content,1fr); gap:10px; min-width:0 }
      body .org > .resident-unit-stack > .unit { min-height:0!important; min-width:0 }
    `;
    document.head.appendChild(style);
    function update(org) {
      const cards = Array.from(org.children);
      const original = cards.find(card => card.dataset.planId === 'element-mtfhubq9-d8vhwq')
        || cards.find(card => card.matches('.unit') && card.querySelector('h3')?.textContent.trim() === 'شؤون المقيمين');
      if (!original || org.querySelector('.resident-unit-stack')) return;
      const stack = document.createElement('div');
      stack.className = 'resident-unit-stack';
      const extra = document.createElement('div');
      extra.className = 'unit';
      extra.dataset.planId = 'unit-additional-resident-column';
      const title = document.createElement('h3');
      title.dataset.planId = 'unit-additional-resident-title';
      title.textContent = 'وحدة جديدة';
      const people = document.createElement('div');
      people.className = 'people';
      extra.append(title, people);
      original.before(stack);
      stack.append(original, extra);
    }
    function scan(node) {
      if (node.nodeType !== 1) return;
      if (node.matches('.org')) update(node);
      else node.querySelectorAll('.org').forEach(update);
    }
    scan(deck);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.target.matches?.('.org')) update(record.target);
        for (const node of record.addedNodes) scan(node);
      }
    }).observe(deck, {childList:true, subtree:true});
  }
  installUnitCards();
  const styleHref='enhancements/calendar-views-v6.css?v=20260903-6';
  const modules=[
    'enhancements/calendar-views-v6.js?v=20260903-6',
    'enhancements/balance-2026-v6.js?v=20260903-7',
    'enhancements/balance-editor-v7.js?v=20260903-7',
    'enhancements/resident-affairs-bundle-v7.js?v=20260903-7',
    'enhancements/user-management-v8.js?v=20260906-9',
    'enhancements/library-add-fix.js?v=20260903-6'
  ];
  let attempts=0;
  const ready=()=>Boolean(document.querySelector('.deck')&&window.PlanEditorAPI&&window.PlanCalendarV6&&window.PlanCloudAuth);
  const loadStyle=href=>{if(document.querySelector('link[data-occ-calendar-v6]'))return;const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.dataset.occCalendarV6='true';document.head.appendChild(l)};
  const load=src=>new Promise((resolve,reject)=>{const key=src.split('?')[0];if(document.querySelector(`script[data-occ-module="${key}"]`))return resolve();const s=document.createElement('script');s.src=src;s.dataset.occModule=key;s.onload=resolve;s.onerror=()=>reject(new Error(`module_load_failed:${src}`));document.head.appendChild(s)});
  const start=async()=>{attempts++;if(!ready()){if(attempts<120)return setTimeout(start,50);console.error('[operations-command-center] core APIs were not ready');return}try{loadStyle(styleHref);for(const src of modules)await load(src);console.info('[operations-command-center] stable enhancements v8 ready')}catch(error){console.error('[operations-command-center] safe module load failed',error)}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
