// Independent explanatory cards: no application data or service calls.
const more={
'Web 操作':'透過網站介面進入專案及管理流程；具體可用功能以正式服務為準。',
'LINE 整合':'透過通訊介面提供互動入口與訊息；綁定與權限仍需由服務端確認。',
'iBOX 模組':'歷史原型以小型模組連結實體設備；實際硬體版本與安裝方式仍待核對。',
'依靠人工與既有設備':'資訊散落在不同步驟時，追蹤申請與設備使用狀態需要額外整理。這裡不推估時間或成本。',
'局部改裝與數位流程':'保留原有設備，透過模組與數位介面串連操作、權限與紀錄；實際效益需以現場驗證。',
'權限與資料':'身分、專案資格與核准時段應由服務端驗證；此介紹網站不存取正式資料。',
'LINE 與 Web':'兩種介面可提供不同入口，是否已啟用及實際流程需以正式系統狀態確認。'};
document.querySelectorAll('.card,.compare article').forEach((item)=>{const title=item.querySelector('h3')?.textContent?.trim();if(!title)return;const summary=item.querySelector('p')?.textContent?.trim()||'';const inner=document.createElement('div');inner.className='flip-inner';const front=document.createElement('div');front.className='flip-face flip-front';while(item.firstChild)front.append(item.firstChild);const back=document.createElement('div');back.className='flip-face flip-back';back.setAttribute('aria-hidden','true');const heading=document.createElement('h3');heading.textContent=title;const copy=document.createElement('p');copy.textContent=more[title]||summary;back.append(heading,copy);inner.append(front,back);const toggle=document.createElement('button');toggle.type='button';toggle.className='flip-toggle';toggle.setAttribute('aria-expanded','false');toggle.textContent='了解更多 ↗';item.classList.add('flip-item');item.append(inner,toggle);function flip(){const open=item.classList.toggle('is-flipped');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'返回介紹 ↶':'了解更多 ↗';front.setAttribute('aria-hidden',String(open));back.setAttribute('aria-hidden',String(!open))}toggle.addEventListener('click',flip);item.addEventListener('click',e=>{if(!e.target.closest('button,a'))flip()})});
