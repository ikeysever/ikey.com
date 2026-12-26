(() => {
'use strict';
const root=document.getElementById('wf'); if(!root)return;
const $=id=>document.getElementById('wf-'+id);
const N=(title,module,copy,event,route,data,security,kind='active',result='',branches=null)=>({title,module,copy,event,route,data,security,kind,result,branches});
const auth=()=>N('使用者登入','Web / Render','使用者先登入網頁，由服務端辨識帳號與登入狀態。','AUTH_REQUEST','web>render','登入請求（示意）','服務端驗證身分；未登入不可操作。','active','已建立模擬登入程序');
const select=()=>N('選擇專案與裝置','Web / Supabase','使用者選擇有權存取的專案及其裝置，不直接對設備送出控制訊號。','PROJECT_DEVICE_LOOKUP','render>db','專案、成員與裝置關聯','伺服器只提供符合身分的專案與裝置。');
const check=(denied=false)=>N('權限與時段確認','Render / Supabase','系統確認專案身分及裝置使用資格。一般成員必須具備目前有效的核准時段；專案管理者依角色授權。','ACCESS_CHECK','render>db','成員角色、裝置、核准時段','Web 與 LINE 共用 requestProjectUnlock 權限判斷。',denied?'error':'active',denied?'沒有有效使用時段，停止流程。':'身分與時段通過，才可繼續。',['通過','拒絕',denied?1:0]);
const device=(offline=false)=>N('確認裝置狀態','Render / iBOX','服務參考裝置心跳與可用狀態；裝置在線不代表開鎖一定成功。','DEVICE_STATUS','render>db','裝置心跳與狀態','裝置身分、配對及操作權限另行驗證。',offline?'error':'active',offline?'裝置斷線，預設不繼續；若正式介面另行允許嘗試，結果仍須確認。':'裝置狀態正常（模擬）。',['可用','斷線',offline?1:0]);
const queue=()=>N('開鎖指令排入佇列','Render / Supabase','通過確認後由後端建立待執行指令，等待經驗證的裝置領取。','COMMAND_QUEUED','render>db','待執行指令（虛擬）','正式系統依控制開關、裝置驗證及權限決定是否允許建立指令。','active','已排入佇列 ≠ 已開鎖');
const claim=()=>N('iBOX 領取指令','iBOX / Render','ESP32 與服務通訊，領取經授權的待執行指令。','COMMAND_CLAIM','ibox>render','裝置指令領取（示意）','裝置身分驗證與指令領取狀態須符合規範。');
const relay=()=>N('繼電器驅動電子鎖','iBOX / ESP32','控制模組透過繼電器驅動電子鎖，等候硬體執行結果。','RELAY_ACTUATION','ibox','虛擬鎖具動作','本頁完全不觸發真實硬體；不將指令送出當作成功。');
const report=(failed=false)=>N(failed?'回授未驗證':'裝置回授確認','iBOX / Render','裝置回報執行結果，後端依回報判斷是否能確認實體開鎖。',failed?'UNLOCK_UNVERIFIED':'UNLOCK_VERIFIED','ibox>render','執行結果與回授狀態','只在取得可信實體回授時標示成功。',failed?'error':'success',failed?'未取得成功回授；不可認定已開鎖。':'模擬回授已驗證，開鎖成功。');
const notify=(channel='web',failed=false)=>N(failed?'結果未確認與通知':'結果回傳與紀錄',channel==='line'?'Render / LINE':'Render / Web','服務將已確認或尚未確認的結果回傳操作介面，並保留必要操作紀錄。',failed?'RESULT_UNCONFIRMED':'RESULT_RECEIPT','render>'+channel,'操作結果（虛擬）','結果通知不得取代裝置回授。',failed?'error':'success',failed?'顯示異常原因，必要時由使用者重新操作。':'使用者收到模擬操作結果。');
const stop=(title,copy,event,route='render>web')=>N(title,'Render',copy,event,route,'拒絕或異常結果','本情境不再執行後續裝置動作。','error','流程安全結束');
const lineAuth=()=>N('確認 LINE 帳號綁定','LINE / Render','系統辨識 LINE 使用者，確認帳號已和 iKey 身分綁定。','LINE_BINDING_CHECK','line>render','LINE 身分及綁定狀態','僅已綁定且符合正式身分規則的帳號可操作。');
const lineMenu=()=>N('輸入開鎖／選擇裝置','LINE / Render','使用者可由 LINE 開鎖指令進入裝置選單，再確認本次選擇。','LINE_UNLOCK_SELECTION','line>render','操作指令、裝置選擇','選單時效、身分與裝置選擇由後端重新驗證。');
const scheduleStart=()=>N('填寫時間與申請原因','Web / LINE','選擇專案、裝置、開始及結束時間與申請原因。','SCHEDULE_FORM','web>render','申請裝置、時段、原因','輸入需符合專案與排程規則。');
const schedulePending=()=>N('送出申請，等待審核','Render / Supabase','新增待審核排程紀錄。此時沒有核准使用權，也不會送出開鎖指令。','REQUEST_PENDING','render>db','Project_Access_Requests：pending','服務驗證申請人與裝置所屬專案。','waiting','待管理者審核');
const review=(rejected=false)=>N('管理者審核','Web / Render','具審核權限的管理者決定核准或拒絕申請。','REVIEW_DECISION','web>render','審核決定與申請識別','只有具有管理權限的操作者能執行審核。',rejected?'error':'waiting',rejected?'誰都不會因拒絕而獲得使用資格。':'等待審核決定（模擬）。',['核准','拒絕',rejected?1:0]);
const approved=()=>N('儲存核准結果','Render / Supabase','核准結果寫入排程紀錄，後續依使用時段判斷開鎖資格。','REQUEST_APPROVED','render>db','approved 與使用起訖時間','核准本身不會建立開鎖指令。','success','排程已核准，尚未開鎖');
const activeSchedule=()=>N('核准時段內取得資格','Render / Supabase','進入核准時段後，成員仍需主動提出開鎖請求，由服務再次驗證。','TIME_WINDOW_ACTIVE','render>db','目前時間與核准起訖','僅開始時間已到且尚未到結束時間的核准排程有效。','success','可提出開鎖請求，不代表自動開鎖');
const expired=()=>N('排程時間結束','Render / Supabase','時段結束後不再授予新的開鎖請求資格。','TIME_WINDOW_EXPIRED','render>db','時段已結束','既有開鎖結果與新的請求權限分別處理。','success','排程結束');
const scenes=[
 {name:'快速開鎖',icon:'↗',title:'選擇裝置，確認使用權限',desc:'Web 使用者從登入到實體回授的完整流程。',variants:['正常開鎖','權限不足','裝置斷線','回授失敗'],make:v=>[auth(),select(),check(v===1),...(v===1?[stop('拒絕開鎖','沒有有效授權，介面顯示拒絕原因。','ACCESS_DENIED')]:[device(v===2),...(v===2?[stop('裝置斷線','操作停止並提示裝置狀態。','DEVICE_OFFLINE')]:[queue(),claim(),relay(),report(v===3),notify('web',v===3)])])]},
 {name:'排程申請',icon:'▦',title:'申請、審核與使用時段',desc:'排程核准只提供時段資格，不會自動驅動電子鎖。',variants:['審核核准','審核拒絕'],make:v=>[auth(),select(),scheduleStart(),schedulePending(),review(v===1),...(v===1?[N('儲存拒絕結果','Render / Supabase','將申請標為 rejected，不建立有效時段。','REQUEST_REJECTED','render>db','rejected','拒絕後不授予操作資格。','error','未核准，申請結束')]:[approved(),activeSchedule(),expired()])]},
 {name:'LINE 操作',icon:'◉',title:'在 LINE 中操作 iKey',desc:'綁定身分、選擇裝置、授權及回傳結果。',variants:['正常開鎖','未完成綁定','未授權','回授未確認'],make:v=>[lineAuth(),...(v===1?[stop('提示完成帳號綁定','尚未完成綁定，需先透過正式帳號流程完成身分確認。','LINE_NOT_BOUND','render>line')]:[lineMenu(),check(v===2),...(v===2?[stop('無開鎖權限','LINE 提示權限不足，不建立裝置指令。','LINE_ACCESS_DENIED','render>line')]:[device(),queue(),claim(),relay(),report(v===3),notify('line',v===3)])])]},
 {name:'管理者操作',icon:'♙',title:'管理成員、權限與申請',desc:'管理者透過 Web 依專案角色管理成員及排程。',variants:['核准申請','拒絕申請'],make:v=>[auth(),N('選擇管理專案','Web / Render','管理者開啟具有管理資格的專案。','ADMIN_PROJECT_SELECT','web>render','專案識別與身分','後端再次確認專案管理角色。'),N('查看成員及待審核項目','Render / Supabase','讀取專案成員、邀請與排程申請。','MEMBERSHIP_LOOKUP','render>db','Project_Access、Project_Access_Requests','只顯示管理範圍內的資料。'),N('調整成員權限','Web / Render','有權限的管理者依規則調整特定成員角色或處理加入申請。','ROLE_UPDATE','web>render','成員角色修改（示意）','受角色與成員管理規則限制；不改變正式資料。'),review(v===1),v===1?N('保存拒絕結果','Render / Supabase','申請狀態更新為拒絕，不開放該時段。','ADMIN_REJECT','render>db','rejected','未核准不授予資格。','error','否決申請已儲存（模擬）'):approved(),N('回傳管理結果','Render / Web','介面顯示處理結果；核准通知依正式通知設定處理。','ADMIN_RESULT','render>web','操作結果','管理變更與實體開鎖分開處理。','success','管理流程結束')]},
 {name:'iBOX 運作',icon:'▣',title:'從指令領取到電子鎖回授',desc:'展示 ESP32、繼電器及鎖具之間的控制機制。',variants:['實體回授成功','回授未確認'],make:v=>[N('裝置心跳','iBOX / Render','裝置定期回報連線與鎖具狀態，服務據此判斷可用性。','DEVICE_HEARTBEAT','ibox>render','連線心跳、鎖具狀態','正式程式記載心跳約 30 秒；逾 120 秒可能判為離線。'),queue(),claim(),N('ESP32 處理指令','iBOX / ESP32','控制器辨識待執行指令並依設備設定控制鎖具。','DEVICE_PROCESS','ibox','控制狀態','裝置應避免重複執行已處理的指令。'),relay(),report(v===1),notify('web',v===1)]},
 {name:'異常與例外',icon:'⚠',title:'異常如何安全結束',desc:'播放循環自動依序展示五種異常路徑。',variants:['資格不足','申請未核准','裝置斷線','通訊／儲存異常','開鎖回授未確認'],make:v=>v===0?[auth(),select(),check(true),stop('停止開鎖請求','權限不足，不建立待執行指令。','ACCESS_DENIED')]:v===1?[auth(),scheduleStart(),schedulePending(),review(true),stop('申請未核准','不產生有效使用時段。','REQUEST_REJECTED')]:v===2?[auth(),select(),check(),device(true),stop('提示裝置斷線','預設提示離線且停止操作；不得假定裝置已開鎖。','DEVICE_OFFLINE')]:v===3?[auth(),select(),N('服務查詢失敗','Render / Supabase','服務無法完整驗證裝置或權限，停止本次請求。','UNLOCK_LOOKUP_UNAVAILABLE','render>db','查詢失敗（模擬）','查詢失敗不可視為權限通過。','error','目前無法確認權限',['可驗證','不可驗證',1]),stop('顯示錯誤並停止','保留未知狀態，提示稍後重試。','SERVICE_UNAVAILABLE')]:[check(),device(),queue(),claim(),relay(),report(true),notify('web',true)]},
 {name:'完整資料流',icon:'⇄',title:'跨 Web、LINE、雲端與 iBOX',desc:'呈現主要系統角色與雙向資料交換；不表示所有操作都走完全相同路徑。',variants:['Web 開鎖資料流','LINE 開鎖資料流'],make:v=>[v?lineAuth():auth(),v?lineMenu():select(),check(),device(),queue(),claim(),relay(),report(),notify(v?'line':'web')]}
];
let scene=0,variant=0,step=0,steps=scenes[0].make(0),speed=1,loop='single',intended=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,running=false,timer=null,remaining=3000,started=0,focus=false,zoom=1,fitMode=true,fitAll=false,audioEnabled=false,ctx=null,packetRaf=0,path=null,reverse=false,phaseStart=0,quality='standard',frameSamples=[],lastFrame=0,lastQualityCheck=0,lowPower=false,transitionTimer=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const els={nodes:$('nodes'),viewport:$('viewport'),canvas:$('canvas'),timeline:$('timeline'),tabs:$('tabs'),select:$('scene'),variant:$('variant')};
const labels={web:'Web',line:'LINE',render:'Render',db:'Supabase',ibox:'iBOX'};
const nodeStatus={active:'處理中',waiting:'等待審核',error:'異常／停止',success:'完成確認'};
const makeEl=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const btn=(text,fn)=>{let b=makeEl('button','',text);b.type='button';b.addEventListener('click',fn);return b};
function configureQuality(){
  if(reduced.matches||lowPower||navigator.hardwareConcurrency<=2)quality='low';
  else if(matchMedia('(pointer: coarse)').matches||innerWidth<850||navigator.hardwareConcurrency<=4)quality='standard';
  else quality='high';
  applyQuality();
}
function applyQuality(){root.dataset.quality=quality;$('quality').textContent={high:'高效能模式',standard:'標準模式',low:'節能／簡化模式'}[quality]}
configureQuality();
if(navigator.getBattery)navigator.getBattery().then(b=>{const update=()=>{lowPower=!b.charging&&b.level<.2;configureQuality()};update();b.addEventListener('levelchange',update);b.addEventListener('chargingchange',update)}).catch(()=>{});
reduced.addEventListener?.('change',()=>{if(reduced.matches){intended=false;syncRun()}configureQuality();renderNetwork()});
scenes.forEach((s,i)=>{let b=btn('',()=>changeScene(i,true));b.append(makeEl('strong','',s.icon),makeEl('span','',s.name));b.setAttribute('aria-label',s.name);els.tabs.append(b);let o=makeEl('option','',s.name);o.value=i;els.select.append(o)});
els.select.addEventListener('change',()=>changeScene(Number(els.select.value),true));
els.variant.addEventListener('change',()=>{variant=Number(els.variant.value);step=0;steps=scenes[scene].make(variant);pauseManual();buildSteps();render(true)});
function buildSteps(){
  els.nodes.replaceChildren();els.timeline.replaceChildren();
  steps.forEach((n,i)=>{
    let b=btn('',()=>chooseStep(i));b.className='wf-node';b.dataset.kind=n.kind;b.setAttribute('aria-label',(i+1)+' '+n.title);b.append(makeEl('span','wf-node-number',String(i+1).padStart(2,'0')));
    let body=makeEl('span','wf-node-text');body.append(makeEl('strong','',n.title),makeEl('small','',n.module));b.append(body,makeEl('span','wf-node-state','○'));els.nodes.append(b);
    if(n.branches){let branches=makeEl('div','wf-branch');n.branches.slice(0,2).forEach((name,j)=>{let tag=makeEl('span',(j===1?'error ':'')+(j===n.branches[2]?'selected':''),name);branches.append(tag)});els.nodes.append(branches)}
    if(i<steps.length-1){let e=makeEl('div','wf-edge');e.dataset.edge=i;e.setAttribute('aria-hidden','true');e.append(makeEl('i'));els.nodes.append(e)}
    let t=btn(String(i+1),()=>chooseStep(i));t.title=n.title;t.setAttribute('aria-label','跳至 '+n.title);els.timeline.append(t);
  });
  if(fitMode)fit();else resizeCanvas();
}
function changeScene(i,manual=false){
  if(manual)pauseManual();scene=i;variant=0;step=0;steps=scenes[scene].make(variant);
  renderScene();buildSteps();render(true);
}
function renderScene(){
  const s=scenes[scene];
  $('category').textContent=s.name;$('title').textContent=s.title;$('subtitle').textContent=s.desc;
  $('scene-count').textContent=(scene+1)+' / '+scenes.length;
  els.select.value=String(scene);[...els.tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===scene)));
  els.variant.replaceChildren(...s.variants.map((v,i)=>{let o=makeEl('option','',v);o.value=i;return o}));els.variant.value=String(variant);$('variant-row').hidden=s.variants.length<2;
}
function render(full=false){
  const n=steps[step];
  if(full){clearTimeout(transitionTimer);if(quality!=='low'&&!reduced.matches){els.nodes.animate?.([{opacity:.35,transform:els.nodes.style.transform+' translateY(5px)'},{opacity:1,transform:els.nodes.style.transform}],{duration:800,easing:'ease-out'});}}
  [...els.nodes.querySelectorAll('.wf-node')].forEach((b,i)=>{let state=i<step?'done':i===step?'active':'pending';b.dataset.state=state;b.setAttribute('aria-pressed',String(i===step));b.querySelector('.wf-node-state').textContent=i<step?'✓':i===step?(n.kind==='error'?'!':n.kind==='waiting'?'◷':n.kind==='success'?'✓':'●'):'○'});
  [...els.nodes.querySelectorAll('.wf-edge')].forEach((e,i)=>e.dataset.state=i<step-1?'done':i===step-1||i===step?'active':'pending');
  [...els.timeline.children].forEach((b,i)=>{b.dataset.state=i<step?'done':i===step?'active':'pending';b.setAttribute('aria-pressed',String(i===step))});
  $('module').textContent=n.module;$('count').textContent=String(step+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0');
  $('step-title').textContent=n.title;$('step-copy').textContent=n.copy;$('result').textContent=n.result||nodeStatus[n.kind]+' · 模擬處理';$('result').dataset.kind=n.kind;
  $('tech-module').textContent=n.module;$('tech-data').textContent=n.data;$('tech-security').textContent=n.security;$('event').textContent=n.event;$('timeline-label').textContent='步驟 '+(step+1)+' / '+steps.length;
  $('prev').disabled=step===0;$('next').disabled=step===steps.length-1;
  if(!running)$('announcement').textContent=n.title+'：'+(n.result||n.copy);
  if(focus){let b=els.nodes.querySelectorAll('.wf-node')[step];if(b){let pos=b.getBoundingClientRect(),vp=els.viewport.getBoundingClientRect();els.viewport.scrollTo({top:els.viewport.scrollTop+pos.top-vp.top-(vp.height-pos.height)/2,behavior:reduced.matches?'instant':'smooth'})}}
  renderNetwork();if(running)beep(n.kind);
}
function resetClock(){remaining=3000/speed;started=performance.now()}
function clearClock(preserve=true){if(timer!==null){clearTimeout(timer);timer=null;if(preserve)remaining=Math.max(0,remaining-(performance.now()-started))}}
function schedule(){clearClock(false);if(!running)return;started=performance.now();timer=setTimeout(()=>{timer=null;advance();resetClock();schedule()},Math.max(0,remaining))}
function advance(){
  if(step<steps.length-1){step++;render();return}
  if(loop==='all'){if(variant<scenes[scene].variants.length-1){variant++;step=0;steps=scenes[scene].make(variant);els.variant.value=String(variant);buildSteps();render(true)}else changeScene((scene+1)%scenes.length)}
  else{variant=(variant+1)%scenes[scene].variants.length;step=0;steps=scenes[scene].make(variant);els.variant.value=String(variant);buildSteps();render(true)}
}
function syncRun(){
  let next=intended&&visible&&!document.hidden;
  if(running!==next){running=next;if(running){lastQualityCheck=performance.now();frameSamples=[];schedule()}else clearClock(true);renderNetwork()}
  root.dataset.paused=String(!running);$('status').dataset.playing=String(running);
  $('status').querySelector('span').textContent=running?'播放中':intended?'畫面外暫停':'已暫停';
  $('play').textContent=intended?'Ⅱ 暫停':'▶ 播放';$('play').setAttribute('aria-label',intended?'暫停':'播放');
}
function pauseManual(){intended=false;clearClock(false);resetClock();syncRun()}
function chooseStep(i){pauseManual();step=i;render();beep(steps[step].kind)}
$('play').addEventListener('click',()=>{intended=!intended;if(intended&&remaining<=0)resetClock();syncRun();beep('active')});
$('restart').addEventListener('click',()=>{pauseManual();step=0;render();els.viewport.scrollTop=0});
$('prev').addEventListener('click',()=>chooseStep(Math.max(0,step-1)));$('next').addEventListener('click',()=>chooseStep(Math.min(steps.length-1,step+1)));
$('speed').addEventListener('change',()=>{let old=speed;clearClock(true);speed=Number($('speed').value);remaining=remaining*old/speed;if(running)schedule()});
$('loop').addEventListener('change',()=>{loop=$('loop').value});
$('focus').addEventListener('click',()=>{focus=!focus;$('focus').setAttribute('aria-pressed',String(focus));$('focus').textContent='聚焦：'+(focus?'開':'關');if(focus)render()});
function resizeCanvas(){
  let w=els.nodes.offsetWidth*zoom,h=els.nodes.offsetHeight*zoom;
  els.canvas.style.width=Math.max(els.viewport.clientWidth,w+20)+'px';els.canvas.style.height=Math.max(els.viewport.clientHeight,h+8)+'px';
  els.nodes.style.transform='translateX(-50%) scale('+zoom+')';$('fit').setAttribute('aria-pressed',String(fitAll&&fitMode));$('zoom').textContent=Math.round(zoom*100)+'%';
  $('minus').disabled=zoom<=.45;$('plus').disabled=zoom>=1.8;
}
function fit(){fitMode=true;zoom=Math.max(.45,Math.min(1,(els.viewport.clientWidth-22)/340,fitAll?(els.viewport.clientHeight-8)/Math.max(1,els.nodes.offsetHeight):1));resizeCanvas();els.viewport.scrollLeft=0;els.viewport.scrollTop=0}
function setZoom(v){fitMode=false;fitAll=false;zoom=Math.max(.45,Math.min(1.8,v));resizeCanvas()}
$('minus').addEventListener('click',()=>setZoom(zoom-.15));$('plus').addEventListener('click',()=>setZoom(zoom+.15));$('fit').addEventListener('click',()=>{fitAll=!fitAll;fit()});
els.viewport.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();setZoom(zoom+(e.deltaY<0?.1:-.1))}},{passive:false});
let pinch=null;els.viewport.addEventListener('touchstart',e=>{if(e.touches.length===2){pinch={dist:Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),zoom};e.preventDefault()}},{passive:false});els.viewport.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){e.preventDefault();setZoom(pinch.zoom*Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)/Math.max(1,pinch.dist))}},{passive:false});for(const ev of ['touchend','touchcancel'])els.viewport.addEventListener(ev,()=>{pinch=null});
let drag=null;els.viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:els.viewport.scrollLeft,sy:els.viewport.scrollTop};els.viewport.setPointerCapture(e.pointerId);els.viewport.classList.add('wf-drag')});
els.viewport.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id){els.viewport.scrollLeft=drag.sx+drag.x-e.clientX;els.viewport.scrollTop=drag.sy+drag.y-e.clientY}});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])els.viewport.addEventListener(ev,()=>{drag=null;els.viewport.classList.remove('wf-drag')});
const full=$('full');function fullState(){const active=document.fullscreenElement===root||root.classList.contains('wf-fallback-full');full.setAttribute('aria-pressed',String(active));full.textContent=active?'×':'⛶';requestAnimationFrame(()=>fitMode?fit():resizeCanvas())}
full.addEventListener('click',async()=>{if(root.classList.contains('wf-fallback-full'))root.classList.remove('wf-fallback-full');else if(document.fullscreenElement===root)await document.exitFullscreen();else{try{if(!root.requestFullscreen)throw Error('unsupported');await root.requestFullscreen()}catch{root.classList.add('wf-fallback-full')}}fullState()});document.addEventListener('fullscreenchange',fullState);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('wf-fallback-full')){root.classList.remove('wf-fallback-full');fullState()}});
let resize=0;window.addEventListener('resize',()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(()=>{configureQuality();if(fitMode)fit();else resizeCanvas()})});
if('ResizeObserver'in window)new ResizeObserver(()=>{if(fitMode)fit();else resizeCanvas()}).observe(els.viewport);
const routes={'web>render':'web-render','line>render':'line-render','render>db':'render-db','render>ibox':'render-ibox'};
function renderNetwork(){
  cancelAnimationFrame(packetRaf);packetRaf=0;
  const n=steps[step],parts=n.route.split('>'),rev=parts.slice().reverse().join('>'),id=routes[n.route]||routes[rev];
  path=id?document.getElementById('wf-'+id):null;reverse=!!id&&!routes[n.route];
  root.querySelectorAll('.wf-net-wire path').forEach(p=>p.classList.toggle('active',p===path));
  root.querySelectorAll('[data-net]').forEach(p=>p.classList.toggle('active',parts.includes(p.dataset.net)));
  $('net-status').textContent=path?'模擬傳輸':'本機處理';$('packet-route').textContent=parts.map(k=>labels[k]).join(' → ');$('packet-name').textContent=n.event;
  $('packets').style.display=path?'':'none';phaseStart=performance.now();lastFrame=0;if(!lastQualityCheck)lastQualityCheck=phaseStart;
  drawPacket(.55);
  if(path&&running&&$('network').open&&quality!=='low'&&!reduced.matches)packetRaf=requestAnimationFrame(packetTick);
}
function drawPacket(p){if(!path)return;let length=path.getTotalLength();let a=path.getPointAtLength(length*(reverse?1-p:p)),b=path.getPointAtLength(length*(reverse?p:1-p));$('packet-forward').setAttribute('cx',a.x);$('packet-forward').setAttribute('cy',a.y);$('packet-reverse').setAttribute('cx',b.x);$('packet-reverse').setAttribute('cy',b.y)}
function packetTick(t){
  if(!running||!path||!$('network').open||quality==='low')return;
  if(lastFrame)frameSamples.push(t-lastFrame);lastFrame=t;
  if(t-lastQualityCheck>1800){const avg=frameSamples.reduce((a,b)=>a+b,0)/Math.max(1,frameSamples.length);if(avg>39&&quality==='standard'){quality='low';applyQuality();drawPacket(.55);return}if(avg>25&&quality==='high'){quality='standard';applyQuality()}frameSamples=[];lastQualityCheck=t;}
  if(quality==='high'||!packetTick.lastDraw||t-packetTick.lastDraw>=32){drawPacket(((t-phaseStart)/(1200/speed))%1);packetTick.lastDraw=t}
  packetRaf=requestAnimationFrame(packetTick)
}
$('network').addEventListener('toggle',renderNetwork);
function beep(kind){
  if(!audioEnabled||!ctx||ctx.state!=='running'||document.hidden||!visible)return;
  try{let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value={active:540,waiting:390,error:200,success:840}[kind]||540;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.035,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.12);o.onended=()=>{o.disconnect();g.disconnect()}}catch{}
}
$('sound').addEventListener('click',async()=>{if(audioEnabled){audioEnabled=false;ctx?.suspend().catch(()=>{})}else{try{let A=window.AudioContext||window.webkitAudioContext;if(!A)throw Error('not supported');ctx=ctx||new A();await ctx.resume();audioEnabled=ctx.state==='running';beep('active')}catch{audioEnabled=false;$('sound').title='此瀏覽器無法播放音效'}}$('sound').textContent='音效：'+(audioEnabled?'開':'關');$('sound').setAttribute('aria-pressed',String(audioEnabled))});
renderScene();buildSteps();render(true);resetClock();
if('IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRect.height>=Math.min(140,root.offsetHeight);syncRun()},{threshold:[0,.01,.03,.05,.08,.1,.15,.2,.3,.5]}).observe(root)}else{visible=true;syncRun()}
document.addEventListener('visibilitychange',syncRun);document.fonts?.ready.then(()=>{if(fitMode)fit()});
})();
