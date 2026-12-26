// Browser-free regression test for the workflow state machine; no network or production service.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
class Element{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.style={};this.attributes={};this.className='';this.textContent='';this.events={};this.hidden=false;this.value='';this.open=true;this.clientWidth=360;this.clientHeight=500;this.offsetWidth=340;this.offsetHeight=600;this.scrollLeft=0;this.scrollTop=0;this.classList={toggle:(c,on)=>{if(on&&!this.className.split(' ').includes(c))this.className+=' '+c;else if(!on)this.className=this.className.split(' ').filter(x=>x!==c).join(' ')},add:c=>this.classList.toggle(c,true),remove:c=>this.classList.toggle(c,false),contains:c=>this.className.split(' ').includes(c)};}
 append(...e){this.children.push(...e)}
 replaceChildren(...e){this.children=e}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]}
 addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
 fire(k){for(const f of this.events[k]||[])f({target:this,preventDefault(){}})}
 click(){this.fire('click')}
 querySelectorAll(q){const matches=e=>q.startsWith('.')?e.className.split(' ').includes(q.slice(1)):q==='[data-net]'?e.dataset.net!==undefined:q==='.wf-net-wire path'?e.isWire:e.tagName===q.toUpperCase();let a=[];for(const e of this.children){if(matches(e))a.push(e);a.push(...e.querySelectorAll(q))}return a}
 querySelector(q){return this.querySelectorAll(q)[0]}
 getBoundingClientRect(){return{top:0,height:50}}
 scrollTo(o){this.scrollTop=o.top}
 getTotalLength(){return 100}
 getPointAtLength(x){return{x,y:x}}
 animate(){}
}
const ids={};const get=id=>ids[id]??=new Element();const root=get('wf');
get('wf-status').append(new Element('span'));for(let k of ['web','line','render','db','ibox']){let e=new Element();e.dataset.net=k;root.append(e)}for(let k of ['web-render','line-render','render-db','render-ibox']){let e=get('wf-'+k);e.isWire=true;root.append(e)}
const media={matches:false,addEventListener(){}},doc=new Element();doc.getElementById=get;doc.createElement=tag=>new Element(tag);doc.hidden=false;doc.fonts={ready:Promise.resolve()};let clock=0,timers=new Map(),seq=0,observer;
const window={addEventListener(){}};const context={document:doc,window,innerWidth:1440,matchMedia:()=>media,navigator:{hardwareConcurrency:8},performance:{now:()=>clock},setTimeout:(f,ms)=>{let id=++seq;timers.set(id,{f,at:clock+ms});return id},clearTimeout:id=>timers.delete(id),requestAnimationFrame:()=>++seq,cancelAnimationFrame(){},IntersectionObserver:class{constructor(f){observer=f}observe(){}},ResizeObserver:class{observe(){}},console};
window.IntersectionObserver=context.IntersectionObserver; window.ResizeObserver=context.ResizeObserver; vm.runInNewContext(fs.readFileSync('js/workflow.js','utf8'),context);
const el=k=>get('wf-'+k),value=(k,v)=>{el(k).value=String(v);el(k).fire('change')};
const stepCount=()=>el('timeline').children.length;
const choose=(s,v)=>{value('scene',s);value('variant',v)};
const finish=()=>el('timeline').children.at(-1).click();
function tick(ms){const end=clock+ms;for(;;){let next=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end)break;clock=next[1].at;timers.delete(next[0]);next[1].f()}clock=end}
assert.equal(el('tabs').children.length,7);
let variants=0,nodes=0;
for(let scene=0;scene<7;scene++){
 value('scene',scene);const variantCount=el('variant').children.length;
 for(let v=0;v<variantCount;v++){choose(scene,v);variants++;
  for(let i=0;i<stepCount();i++){el('timeline').children[i].click();nodes++;assert.equal(el('timeline').children[i].getAttribute('aria-pressed'),'true');assert.ok(el('step-title').textContent);assert.ok(el('tech-security').textContent);assert.ok(el('event').textContent);}
 }
}
choose(0,1);finish();assert.equal(el('event').textContent,'ACCESS_DENIED');
choose(1,0);assert.ok(!el('nodes').children.some(e=>e.textContent==='COMMAND_QUEUED'));finish();assert.equal(el('event').textContent,'TIME_WINDOW_EXPIRED');
choose(1,1);finish();assert.equal(el('event').textContent,'REQUEST_REJECTED');
choose(4,1);finish();assert.equal(el('event').textContent,'RESULT_UNCONFIRMED');
choose(0,0);observer([{isIntersecting:true,intersectionRect:{height:500}}]);el('play').click();tick(2999);assert.match(el('count').textContent,/^01 /);tick(1);assert.match(el('count').textContent,/^02 /);
observer([{isIntersecting:false,intersectionRect:{height:0}}]);let before=el('count').textContent;tick(6000);assert.equal(el('count').textContent,before);observer([{isIntersecting:true,intersectionRect:{height:500}}]);tick(3000);assert.match(el('count').textContent,/^03 /);
el('play').click();before=el('count').textContent;tick(6000);assert.equal(el('count').textContent,before);
choose(5,0);finish();el('play').click();tick(3000);assert.equal(el('variant').value,'1');assert.match(el('count').textContent,/^01 /);
choose(6,1);finish();value('loop','all');el('play').click();tick(3000);assert.equal(el('scene').value,'0');assert.equal(el('variant').value,'0');
value('speed',2);tick(1500);assert.match(el('count').textContent,/^02 /);
el('play').click();let z=parseInt(el('zoom').textContent);el('plus').click();assert.ok(parseInt(el('zoom').textContent)>z);el('fit').click();assert.equal(el('fit').getAttribute('aria-pressed'),'true');
assert.equal(typeof context.fetch,'undefined'); console.log(JSON.stringify({scenarios:7,variants,nodes,playback:'PASS',pause:'PASS',loop:'PASS',zoom:'PASS',isolated:true}));
