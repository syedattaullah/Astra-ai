const form = document.getElementById('chatForm');
const promptBox = document.getElementById('prompt');
const messagesEl = document.getElementById('messages');
const welcome = document.getElementById('welcome');
const sendBtn = document.getElementById('sendBtn');
const history = [];
function resize(){promptBox.style.height='auto';promptBox.style.height=Math.min(promptBox.scrollHeight,150)+'px'}
promptBox.addEventListener('input',resize);
function addMessage(role,text){
  const row=document.createElement('div');row.className='message '+role;
  const avatar=document.createElement('div');avatar.className='message-avatar';avatar.textContent=role==='assistant'?'✳':'Y';
  const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;
  if(role==='assistant'){row.append(avatar,bubble)}else{row.append(bubble,avatar)}
  messagesEl.append(row);messagesEl.scrollIntoView({block:'end',behavior:'smooth'});return bubble;
}
async function send(text){
  text=text.trim();if(!text||sendBtn.disabled)return;
  welcome.style.display='none';messagesEl.classList.add('visible');
  addMessage('user',text);history.push({role:'user',content:text});promptBox.value='';resize();sendBtn.disabled=true;
  const loading=addMessage('assistant','Astra is thinking...');loading.classList.add('typing');
  try{
    const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history})});
    const data=await response.json();if(!response.ok)throw new Error(data.error||'Request failed');
    loading.classList.remove('typing');loading.textContent=data.reply;history.push({role:'assistant',content:data.reply});
  }catch(error){loading.classList.remove('typing');loading.textContent='⚠ '+error.message;}
  sendBtn.disabled=false;promptBox.focus();
}
form.addEventListener('submit',e=>{e.preventDefault();send(promptBox.value)});
promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
document.querySelectorAll('[data-prompt]').forEach(btn=>btn.addEventListener('click',()=>send(btn.dataset.prompt)));
function newChat(){history.length=0;messagesEl.innerHTML='';messagesEl.classList.remove('visible');welcome.style.display='block';promptBox.value='';resize();promptBox.focus()}
document.getElementById('newChat').addEventListener('click',newChat);document.getElementById('topNew').addEventListener('click',newChat);
document.getElementById('focusPrompt').addEventListener('click',()=>{promptBox.value='Help me write ';promptBox.focus();resize()});
document.getElementById('codePrompt').addEventListener('click',()=>{promptBox.value='Help me build or debug ';promptBox.focus();resize()});
document.getElementById('mobileMenu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
