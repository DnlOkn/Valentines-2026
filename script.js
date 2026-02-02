// === Elements ===
const yesBtn = document.getElementById('yesBtn');
const maybeBtn = document.getElementById('maybeBtn');
const toast = document.getElementById('toast');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
const heartsLayer = document.getElementById('hearts');
let W, H;

// === Resize ===
function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

// === Confetti (on Yes) ===
const colors = ['#8b5e3c','#d4b08c','#c49a6c','#a47148','#5e3f28'];
let particles = [];
function burst(x, y, count=140){
  for(let i=0;i<count;i++){
    const angle = Math.random()*Math.PI*2;
    const speed = Math.random()*6+3;
    particles.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed - 2, g: 0.12 + Math.random()*0.09, size: Math.random()*5+3, color: colors[Math.floor(Math.random()*colors.length)], life: 120+Math.random()*40 });
  }
}
function draw(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p=>{ ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, p.size, p.size); p.x += p.vx; p.y += p.vy; p.vy += p.g; p.life -= 1; });
  particles = particles.filter(p=>p.life>0 && p.y < H+20);
  requestAnimationFrame(draw);
}
draw();
function showToast(msg){ toast.textContent = msg; toast.classList.remove('hidden'); setTimeout(()=> toast.classList.add('hidden'), 3000); }

yesBtn.addEventListener('click', ()=>{ burst(window.innerWidth/2, window.innerHeight/2); showToast('Yay! You said YES! 🎉'); });

// === Playful Maybe button ===
let dodge = 0;
maybeBtn.addEventListener('mouseenter', ()=>{
  dodge++;
  const card = document.querySelector('.card');
  const rect = card.getBoundingClientRect();
  const maxX = rect.width - maybeBtn.offsetWidth - 10;
  const maxY = rect.height - maybeBtn.offsetHeight - 10;
  const nx = Math.max(0, Math.min(maxX, Math.random()*maxX));
  const ny = Math.max(0, Math.min(maxY, Math.random()*maxY));
  maybeBtn.style.position = 'relative';
  maybeBtn.style.left = nx + 'px';
  maybeBtn.style.top = ny + 'px';
  if(dodge>4){ maybeBtn.textContent = 'Okay… Yes! 😅'; }
});
maybeBtn.addEventListener('click', ()=>{ showToast('Take your time… I’ll be right here 💖'); });

// === Countdown to February 14 ===
const elD = document.getElementById('dd');
const elH = document.getElementById('hh');
const elM = document.getElementById('mm');
const elS = document.getElementById('ss');

function targetValentines(){
  const now = new Date();
  const year = now.getMonth() > 1 || (now.getMonth() === 1 && now.getDate() > 14) ? now.getFullYear()+1 : now.getFullYear();
  // February is month index 1
  return new Date(year, 1, 14, 0, 0, 0, 0);
}
let target = targetValentines();

function pad(n){ return n.toString().padStart(2,'0'); }

function tick(){
  const now = new Date();
  let diff = Math.max(0, target - now);
  if(diff === 0){ // reached day → set next year
    target = targetValentines();
  }
  const s = Math.floor(diff/1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  elD.textContent = pad(d);
  elH.textContent = pad(h);
  elM.textContent = pad(m);
  elS.textContent = pad(sec);
}
setInterval(tick, 1000); tick();

// === Floating Hearts Animation ===
function createHeart(){
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = '❤';
  const size = 16 + Math.random()*28; // 16–44 px
  const left = Math.random()*100; // vw
  const drift = (Math.random()*120 - 60) + 'px';
  const dur = (7 + Math.random()*6).toFixed(2) + 's';
  heart.style.left = left + 'vw';
  heart.style.fontSize = size + 'px';
  heart.style.setProperty('--drift', drift);
  heart.style.setProperty('--dur', dur);
  heart.style.setProperty('--scale', (0.9 + Math.random()*0.6).toFixed(2));
  heartsLayer.appendChild(heart);
  heart.addEventListener('animationend', ()=> heart.remove());
}

// create hearts at intervals
let heartTimer = setInterval(createHeart, 450);

// Also spawn small bursts occasionally
setInterval(()=>{ for(let i=0;i<3;i++) setTimeout(createHeart, i*120); }, 4000);
