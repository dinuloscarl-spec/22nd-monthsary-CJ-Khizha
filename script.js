// ===== Edit these =====
const START = new Date(2025, 1, 20); // Feb 20, 2025 (year, month 0-11, day). Change to your real date.
const PHOTOS = [
 "Polaroid night","We couldn't stop laughing","The bouquet","Four little moments","Tilted selfie",
 "Four frames, one smile","Field day","KFC date","Gym mirror","Gym mirror, round two",
 "The Film, Seoul","Between classes","Yellow day","Courtside","After the game",
 "Arcade","Arcade, silly face","Paulita's","Paulita's, with flowers",
 "Rollercoaster day","The blue steps","Make a wish","Make a wish, again","Still smiling on the bench"
].map((c,i)=>({src:`images/${String(i+1).padStart(2,'0')}.jpg`,cap:c}));
const POEM = [
 ["The first time",
  "I don't remember what we said the first time we met.|I only remember wanting the conversation to last,|and walking away already planning the next hello."],
 ["Then it became us",
  "Flowers, your hand on my shoulder in photos I pretended not to care about.|Same bouquet in four frames,|and I couldn't tell you which one I liked best,|because in all of them I was looking at you."],
 ["The ordinary days",
  "I admire you in the loud places and the plain ones:|on the grass, waiting for the sky to make up its mind,|at a table with a tray between us,|in the gym mirror where you hold the phone and I just stand there smiling."],
 ["The games",
  "You came to my games and stood at the side of the court,|and I played a little better knowing where you were."],
 ["Now",
  "Twenty-two months later I still admire the same things:|how you laugh with your whole face, how you stay,|how you make a regular day feel like we planned it.|I fell for you slowly, and then I kept falling on purpose."],
 ["Happy 22nd, Khizha",
  "I would meet you for the first time all over again|just to get to love you all over again.|Mahal kita."]
];
// ======================
const $=s=>document.querySelector(s), pad=n=>String(n).padStart(2,'0');

// counter
function tick(){
  const n=new Date(); let m=(n.getFullYear()-START.getFullYear())*12+n.getMonth()-START.getMonth();
  if(n.getDate()<START.getDate())m--;
  const anchor=new Date(START.getFullYear(),START.getMonth()+m,START.getDate());
  const ms=n-anchor;
  $('#months').textContent=m;
  $('#d').textContent=Math.floor(ms/864e5);
  $('#h').textContent=pad(Math.floor(ms/36e5)%24);
  $('#m').textContent=pad(Math.floor(ms/6e4)%60);
  $('#s').textContent=pad(Math.floor(ms/1e3)%60);
}
tick(); setInterval(tick,1000);

// lightbox
let cur=0;
function show(i){cur=(i+PHOTOS.length)%PHOTOS.length;$('#lbImg').src=PHOTOS[cur].src;$('#lbImg').alt=PHOTOS[cur].cap;$('#lbCap').textContent=PHOTOS[cur].cap;$('#lb').hidden=false}
const gal=$('#gallery');
PHOTOS.forEach((p,i)=>{const f=document.createElement('figure');f.tabIndex=0;f.innerHTML=`<img loading="lazy" src="${p.src}" alt="${p.cap}"><figcaption>${p.cap}</figcaption>`;f.onclick=()=>show(i);f.onkeydown=e=>{if(e.key==='Enter')show(i)};gal.append(f)});
document.querySelector('.strip').onclick=e=>show(+e.target.dataset.open);
$('#close').onclick=()=>$('#lb').hidden=true;
$('#prev').onclick=()=>show(cur-1);$('#next').onclick=()=>show(cur+1);
$('#lb').onclick=e=>{if(e.target.id==='lb')$('#lb').hidden=true};
addEventListener('keydown',e=>{if($('#lb').hidden)return;if(e.key==='Escape')$('#lb').hidden=true;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let sx=0;$('#lb').addEventListener('touchstart',e=>sx=e.touches[0].clientX);
$('#lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});

// poem
const box=$('#poemBox');
POEM.forEach(([t,body])=>{const p=document.createElement('p');p.innerHTML=`<h3>${t}</h3>`+body.split('|').map(l=>`<span>${l}</span>`).join('');box.append(p)});
const lines=[...box.querySelectorAll('span')];let li=0;
function nextLine(){if(li<lines.length){lines[li++].classList.add('on');if(li===lines.length)$('#nextLine').disabled=true}}
$('#nextLine').onclick=nextLine;$('#allLines').onclick=()=>{while(li<lines.length)nextLine()};
box.onclick=nextLine;

// memory game
const PAIRS=[7,8,11,14,16,18];let first=null,lock=false,moves=0,found=0;
function build(){
  const b=$('#board');b.innerHTML='';moves=0;found=0;first=null;$('#moves').textContent=0;$('#win').hidden=true;
  [...PAIRS,...PAIRS].sort(()=>Math.random()-.5).forEach(n=>{
    const c=document.createElement('button');c.className='card';c.dataset.n=n;c.setAttribute('aria-label','Hidden card');c.textContent='\u2665';
    c.innerHTML=`\u2665<img src="images/${pad(n)}.jpg" alt="">`;c.onclick=()=>flip(c);b.append(c)});
}
function flip(c){
  if(lock||c.classList.contains('up')||c.classList.contains('done'))return;
  c.classList.add('up');
  if(!first){first=c;return}
  moves++;$('#moves').textContent=moves;
  if(first.dataset.n===c.dataset.n){first.classList.replace('up','done');c.classList.replace('up','done');first=null;if(++found===PAIRS.length)$('#win').hidden=false}
  else{lock=true;const a=first;first=null;setTimeout(()=>{a.classList.remove('up');c.classList.remove('up');lock=false},800)}
}
$('#reset').onclick=build;build();

// letter
$('#env').onclick=()=>{const n=$('#note');n.hidden=!n.hidden;$('#env').setAttribute('aria-expanded',!n.hidden);$('#env span').textContent=n.hidden?'Tap to open':'Tap to close'};
