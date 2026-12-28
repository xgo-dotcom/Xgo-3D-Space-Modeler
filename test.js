// Xgo 3D Space Modeler — jsdom tests
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log('PASS', name); } else { fail++; console.log('FAIL', name); } }
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost/', pretendToBeVisual: true,
  beforeParse(window) {
    // stub canvas 2D context (jsdom has no canvas)
    window.HTMLCanvasElement.prototype.getContext = () => ({
      clearRect(){}, fillRect(){}, beginPath(){}, moveTo(){}, lineTo(){}, closePath(){},
      fill(){}, stroke(){}, fillText(){}, save(){}, restore(){},
      set fillStyle(v){}, get fillStyle(){return ''}, set strokeStyle(v){}, get strokeStyle(){return ''},
      set font(v){}, get font(){return ''}, set textAlign(v){}, get textAlign(){return ''}
    });
  } });
const { window } = dom; const d = window.document;
const errors = [];
window.addEventListener('error', e => errors.push(e.message));

check('title present', d.title.includes('3D Space Modeler'));
check('canvas present', !!d.getElementById('view3d'));
check('room inputs present', !!d.getElementById('roomWidth') && !!d.getElementById('roomDepth') && !!d.getElementById('roomHeight'));
check('wall/floor colour inputs', !!d.getElementById('wallColor') && !!d.getElementById('floorColor'));
check('8 furniture chips', d.querySelectorAll('#furniturePalette .chip').length === 8);
check('quote button', !!d.getElementById('quoteBtn'));
check('website button', !!d.getElementById('websiteBtn'));
check('save/load/export buttons', !!d.getElementById('saveBtn') && !!d.getElementById('loadBtn') && !!d.getElementById('exportJson'));
check('demo-only notice', d.body.textContent.includes('DEMO ONLY'));
check('initial summary 30 m2', d.getElementById('roomSummary').textContent.includes('30.0'));

// apply room 8x4
d.getElementById('roomWidth').value = '8'; d.getElementById('roomDepth').value = '4';
d.getElementById('applyRoom').click();
check('apply room updates summary to 32 m2', d.getElementById('roomSummary').textContent.includes('32.0'));

// add sofa
d.querySelector('[data-type="sofa"]').click();
check('sofa added, list shows Sofa', d.getElementById('itemList').textContent.includes('Sofa'));
check('furniture total $1,299', d.getElementById('furnitureTotal').textContent.includes('1,299'));
// add bed
d.querySelector('[data-type="bed"]').click();
check('2 items, total $2,798', d.getElementById('furnitureTotal').textContent.includes('2,798'));
// move selected (bed)
const before = d.getElementById('itemList').textContent;
d.getElementById('moveRight').click();
check('move changes position', d.getElementById('itemList').textContent !== before);
// rotate item
d.getElementById('rotateItem').click();
check('rotate swaps bed size to 2.1 x 1.8', d.getElementById('itemList').textContent.includes('2.1'));
// quote
d.getElementById('quoteBtn').click();
const q = d.getElementById('quote').textContent;
check('quote shows ESTIMATE ONLY', q.includes('ESTIMATE ONLY'));
check('quote shows total', q.includes('ESTIMATED TOTAL'));
// website preview
d.getElementById('websiteBtn').click();
check('website preview shows project', d.getElementById('websitePreview').textContent.includes('CLIENT WEBSITE PREVIEW'));
// rotate view / zoom
d.getElementById('rotateBtn').click();
check('rotate view updates label', d.getElementById('viewLabel').textContent.includes('90'));
d.getElementById('zoomIn').click();
check('zoom updates label', d.getElementById('viewLabel').textContent.includes('1.2'));
// save / load
d.getElementById('saveBtn').click();
check('save reports saved', d.getElementById('saveStatus').textContent.includes('Saved'));
d.getElementById('clearBtn').click();
check('clear empties list', d.getElementById('itemList').textContent.includes('No furniture'));
d.getElementById('loadBtn').click();
check('load restores 2 items', d.getElementById('furnitureTotal').textContent.includes('Items: 2'));
// export JSON
d.getElementById('exportJson').click();
check('export JSON parses', (() => { try { const j = JSON.parse(d.getElementById('jsonOut').value); return j.items.length === 2; } catch (e) { return false; } })());
// delete (click a row first to select it)
d.querySelector('#itemList tr').click();
d.getElementById('deleteItem').click();
check('delete removes 1 item', d.getElementById('furnitureTotal').textContent.includes('Items: 1'));
// Xgo new specifications v1000.0 checks
check('spec v1000.0 in title and visible on page', d.title.includes('v1000.0') && d.body.textContent.includes('v1000.0'));
check('spec left icon rail with labelled buttons', d.querySelectorAll('.xgo-rail button').length >= 4 && [...d.querySelectorAll('.xgo-rail button')].every(b => b.getAttribute('aria-label') && b.getAttribute('data-xgo-target')));
check('spec help section: steps, honest limits, privacy, licence', !!d.getElementById('xgo-help') && d.getElementById('xgo-help').textContent.includes('How to use') && d.getElementById('xgo-help').textContent.includes('Honest limits') && d.getElementById('xgo-help').textContent.includes('privacy') && d.getElementById('xgo-help').textContent.includes('All Rights Reserved'));
check('spec rail buttons click without throwing', (() => { try { d.querySelectorAll('.xgo-rail button').forEach(b => b.click()); return true; } catch (e) { return false; } })());
check('spec phone-first css: viewport, rail padding, no overflow-x', !!d.querySelector('meta[name=viewport]') && html.includes('padding-left:56px') && html.includes('overflow-x:hidden') && html.includes('.xgo-rail{position:fixed;left:0'));
check('no JS errors', errors.length === 0);
console.log(`\n${pass} passed, ${fail} failed, ${errors.length} JS errors`);
process.exit(fail ? 1 : 0);
