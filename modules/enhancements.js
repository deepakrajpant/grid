export function installEnhancements(api){
 const {state,$,esc,richHTML,rubyMarkup,toast}=api;
 let previousFocus=null,updateWorker=null;
 if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',event=>{
  if(event.data?.type==='CHECK_EXAM_STATUS')event.source?.postMessage({type:'EXAM_STATUS',token:event.data.token,busy:!!(state.exam||state.practice)});
  if(event.data?.type==='UPDATE_DEFERRED')toast('Finish tests in your other tabs before updating the app.','warn');
 });
 const focusables=()=>[...$('modal').querySelectorAll('button,input,textarea,select,a[href],[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
 const observer=new MutationObserver(()=>{
  const modal=$('modal'),open=modal.classList.contains('show');
  if(open&&!modal.dataset.focusManaged){
   previousFocus=document.activeElement;modal.dataset.focusManaged='true';
   const title=modal.querySelector('h3');if(title){title.id='dialogTitle';modal.setAttribute('aria-labelledby',title.id);}
   (focusables()[0]||modal).focus();
  }else if(!open&&modal.dataset.focusManaged){delete modal.dataset.focusManaged;if(previousFocus?.isConnected)previousFocus.focus();}
 });
 observer.observe($('modal'),{attributes:true,attributeFilter:['class'],childList:true});
 document.addEventListener('keydown',event=>{
  if(!$('modal').classList.contains('show'))return;
  if(event.key==='Escape'){event.preventDefault();api.closeModal();return;}
  if(event.key!=='Tab')return;const els=focusables();if(!els.length){event.preventDefault();return;}
  const first=els[0],last=els.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 });

 function showSyncStatus(){
  if(!state.user)return;
  let pending=[];try{pending=api.getPending();}catch(error){state.storageError=error.message;}
  let host=$('resultSyncStatus');
  if(!pending.length&&!state.storageError&&!state.checkpointError){host?.remove();return;}
  if(!host){host=document.createElement('aside');host.id='resultSyncStatus';host.className='sync-status';host.setAttribute('role','status');$('app').prepend(host);}
  const signature=JSON.stringify([pending.map(r=>[r.attemptId,api.pendingError(r.attemptId)]),state.storageError,state.checkpointError]);if(host.dataset.signature===signature)return;host.dataset.signature=signature;
  host.innerHTML='<strong>'+pending.length+' pending cloud result(s)</strong><p>'+esc(state.storageError||state.checkpointError||'Your results are kept on this browser until cloud confirmation. Sign out only after syncing or exporting; signing out clears private browser data.')+'</p><button type="button" data-sync>Retry sync</button><button type="button" data-export>Export pending results</button>'+
   pending.map(r=>'<div class="pending-row"><span>'+esc(r.setName)+' · '+esc(r.percentage)+'%'+(api.pendingError(r.attemptId)?' · Needs retry or support':'')+'</span><button type="button" data-view="'+esc(r.attemptId)+'">View</button><button type="button" data-remove="'+esc(r.attemptId)+'">Remove</button></div>').join('');
  host.querySelector('[data-sync]').onclick=api.retryPending;
  host.querySelector('[data-export]').onclick=()=>api.downloadJSON('dream-japan-pending-results.json',pending);
  host.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{api.saveResult(pending.find(r=>r.attemptId===b.dataset.view));api.navigate('result');});
  host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=async()=>{await api.removePending(b.dataset.remove);showSyncStatus();});
 }

 function addEditor(){
  if(!state.isAdmin||$('richTextEditor'))return;
  const anchor=$('questionsList')||$('extraQuestionRows')||$('aiBankJSON');if(!anchor)return;
  const host=document.createElement('details');host.id='richTextEditor';host.className='card rich-editor';
  host.innerHTML='<summary>Rich text & furigana editor</summary><label>Content format<select class="input" data-mode><option value="auto">Auto (legacy compatible)</option><option value="plain">Plain text</option><option value="html">Sanitized HTML</option></select></label><label>Content<textarea class="input" rows="5" data-content></textarea></label><div class="grid-2"><label>Word<input class="input" data-word placeholder="日本"></label><label>Reading<input class="input" data-reading placeholder="にほん"></label></div><button type="button" class="btn btn-ghost" data-ruby>Insert furigana</button><button type="button" class="btn btn-ghost" data-copy>Copy safe content</button><p class="muted small">Paste the content into a question, passage, choice or explanation. JSON accepts format: {"question":"html","A":"plain"}. Ordinary parentheses are unchanged.</p><div class="rich-preview" aria-label="Content preview" data-preview></div>';
  anchor.before(host);
  const content=host.querySelector('[data-content]'),mode=host.querySelector('[data-mode]'),preview=host.querySelector('[data-preview]');
  const paint=()=>preview.innerHTML=richHTML(content.value,mode.value);
  content.oninput=mode.onchange=paint;
  // Pasting stays text in the textarea, then passes through the allowlist preview.
  host.querySelector('[data-ruby]').onclick=()=>{try{const markup=rubyMarkup(host.querySelector('[data-word]').value,host.querySelector('[data-reading]').value);content.setRangeText(markup,content.selectionStart,content.selectionEnd,'end');mode.value='html';paint();}catch(e){toast(e.message,'err');}};
  host.querySelector('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(mode.value==='plain'?content.value:richHTML(content.value,mode.value));toast('Safe content copied','ok');}catch{content.focus();content.select();toast('Select and copy the content manually.','warn');}};
 }

 function showUpdate(){
  if(!updateWorker||state.exam||state.practice||$('appUpdateReady'))return;
  const host=document.createElement('aside');host.id='appUpdateReady';host.className='sync-status';host.innerHTML='<p>A new app version is ready.</p><button type="button">Update app</button>';
  host.querySelector('button').onclick=()=>{if(state.exam||state.practice)return;updateWorker.postMessage({type:'ACTIVATE_WHEN_IDLE'});navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});};$('app').append(host);
 }
 return {
  showSyncStatus,
  afterRender(){
   showSyncStatus();addEditor();showUpdate();
   if(state.screen==='result'&&api.loadResult()&&!$('practiceMistakes')){const button=document.createElement('button');button.id='practiceMistakes';button.className='btn btn-ghost btn-block mt-1';button.textContent='Practice my mistakes';button.onclick=api.practiceMistakes;document.querySelector('.result-card')?.after(button);}
   if(state.screen==='bookmarks'&&!$('bookmarkSearch')){const cards=[...document.querySelectorAll('.bm-card')];if(cards.length){const label=document.createElement('label');label.textContent='Search saved questions';const input=document.createElement('input');input.id='bookmarkSearch';input.type='search';input.className='input';label.append(input);cards[0].before(label);input.oninput=()=>{const term=input.value.normalize('NFKC').toLocaleLowerCase();for(const card of cards)card.hidden=!card.textContent.normalize('NFKC').toLocaleLowerCase().includes(term);};}}
   if($('retrySavedExam'))$('retrySavedExam').onclick=api.retryExam;
   if($('exportSavedExam'))$('exportSavedExam').onclick=api.exportExam;
   const main=document.querySelector('main');if(main&&!main.hasAttribute('tabindex'))main.tabIndex=-1;
   document.querySelectorAll('.q-text,.passage,.opt-tx,.rich-preview').forEach(el=>el.classList.add('rich-content'));
   if(state.resumeError&&state.screen!=='exam'&&!$('savedCheckpointNotice')){const note=document.createElement('p');note.id='savedCheckpointNotice';note.className='sync-status';note.textContent=state.resumeError;$('app').prepend(note);}
  },
  watchWorker(reg){
   if(reg.waiting){updateWorker=reg.waiting;showUpdate();}
   reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller){updateWorker=worker;showUpdate();}});});
  }
 };
}
