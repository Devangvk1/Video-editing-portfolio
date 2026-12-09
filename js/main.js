// Filter projects
const pills=document.querySelectorAll('.pill'),cards=document.querySelectorAll('.card');
pills.forEach(p=>p.addEventListener('click',()=>{
  pills.forEach(x=>x.setAttribute('aria-pressed',x===p));
  cards.forEach(c=>c.hidden=p.dataset.f!=='all'&&c.dataset.cat!==p.dataset.f);
}));

// Open a video in a pop-up (only when data-video has a link)
const dlg=document.getElementById('player'),slot=document.getElementById('slot');
function open(el,wide){
  let url=el.dataset.video;
  if(!url)return;
  // Google Drive: paste the normal share link and it is converted to an embeddable one
  const d=url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if(d)url='https://drive.google.com/file/d/'+d[1]+'/preview';
  slot.innerHTML=/\.(mp4|webm)$/i.test(url)?'<video src="'+url+'" controls autoplay playsinline></video>':'<iframe src="'+url+(url.includes('?')?'&':'?')+'autoplay=1" allow="autoplay; fullscreen" allowfullscreen></iframe>';
  dlg.classList.toggle('wide',!!wide);
  dlg.showModal();
}
document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>open(c,c.dataset.cat==='cinematic')));
const reel=document.querySelector('.reel');
reel.addEventListener('click',()=>open(reel));
reel.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(reel)}});
function shut(){dlg.close();slot.innerHTML=''}
dlg.querySelector('.close').addEventListener('click',shut);
dlg.addEventListener('click',e=>{if(e.target===dlg)shut()});
dlg.addEventListener('cancel',()=>slot.innerHTML='');

// Contact form: opens the visitor's email app with the message ready to send
document.getElementById('msgForm').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const body='From: '+f.get('name')+' ('+f.get('email')+')\n\n'+f.get('message');
  location.href='mailto:devangvk6@gmail.com?subject='+encodeURIComponent('Project inquiry from '+f.get('name'))+'&body='+encodeURIComponent(body);
});
