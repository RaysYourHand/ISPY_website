// ===== 共用 =====
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const mod = (x) => ((x % FIGS.length) + FIGS.length) % FIGS.length;
const setBg = (el, src) => { el.style.backgroundImage = src ? 'url("' + src + '")' : ''; };


// ===== 設定（換素材、調數字改這裡）=====
const FIGS = [
  { name: 'SAKUPANG', img: 'img/fig1.png', xray: 'img/bone1.png', card: 'img/card1.png', back: 'img/back1.PNG', size: 1.9, dsize: 1, tag: 'img/tag1.png',
    chip: '武器與道具專家',
    text: '年紀最小的忙內，性格充滿活力與奇思妙想。在特務人設中是負責研發各種「戀愛秘密道具」的搞笑擔當，為嚴肅的偵探任務增添了 WISH 標誌性的清爽搞笑與活力。' },
  { name: 'SIONING', img: 'img/fig2.png', xray: 'img/bone2.png', card: 'img/card2.jpg', back: 'img/back2.PNG', size: 1.9, dsize: 1, tag: 'img/tag2.png', chip: '隊長&任務指揮官', text: '負責掌控全盤佈局與指揮，看似是最冷靜老練的特務，但在面對心動對象時，反而最先打破原本的嚴密計畫，顯露出反差的慌亂與深情。' },
  { name: 'KURI', img: 'img/fig3.png', xray: 'img/bone3.png', card: 'img/card3.jpg', back: 'img/back3.PNG', size: 1.9, dsize: 1, tag: 'img/tag3.png', chip: '隱密行動組', text: '擁有極佳的敏捷度與專注力，在舞台上擔綱爆發力強的 Knife-like 群舞與 Rap 核心。人設上是平時不聲不響、一出擊就能直球擊中對方內心的「隱形特攻」。' },
  { name: 'BUBBLENYANG', img: 'img/fig4.png', xray: 'img/bone4.png', card: 'img/card4.jpg', back: 'img/back4.PNG', size: 1.9, dsize: 1, tag: 'img/tag4.png', chip: '情報解碼員', text: '擅長觀察細節與捕捉訊號。在預告照與視覺中，象徵著「透過鏡頭與觀察解開情感謎題」的人，眼神充滿神秘與少年感。' },
  { name: 'DAENGTRIEVER', img: 'img/fig5.png', xray: 'img/bone5.png', card: 'img/card5.jpg', back: 'img/back5.PNG', size: 1.9, dsize: 1, tag: 'img/tag5.png', chip: '感性連結者', text: '主唱責任擔當。JAEHEE 在採訪中提到，這次的聲音轉變是為了表現情感上的成熟。人設上是他用歌聲作為「發射器」，試圖將隱藏的情感透過音樂傳遞給對方。' },
  { name: 'RYONRYON', img: 'img/fig6.png', xray: 'img/bone6.png', card: 'img/card6.jpg', back: 'img/back6.PNG', size: 1.9, dsize: 1, tag: 'img/tag6.png', chip: '情報蒐集與通訊', text: '代表著與粉絲（NCTzen）連結最緊密的橋梁。看似活潑跳脫，但在執行特務觀察任務時，總能第一時間抓到最核心的關鍵情感。' }
];

const CARD = { back: 'back' };
const BAG = { hits: 4 };
const GLOW = [
  'brightness(1.1) drop-shadow(0 0 10px #fff)',
  'brightness(1.25) drop-shadow(0 0 20px #fff) drop-shadow(0 0 40px #ffd6ea)',
  'brightness(1.5) drop-shadow(0 0 30px #fff) drop-shadow(0 0 60px #fff) drop-shadow(0 0 110px #ff8fc8)'
];

const WIPE = { points: 80, amp: 0.1, pad: 60, soft: 50, lag: 30 };

const LINES = [
  { from: 'card', x: 0.27, y: 0.55, diag: 40 },
  { from: 'info', x: 0.74, y: 0.60, diag: 32 }
];
const DOT = 5;
const HIT = { w: 0.5, h: 0.5, cx: 0.5, cy: 0.55 };

const STAR = {
  skipTop: 1,
  gap: 6,
  rowStep: 5.2,
  size: 2.8,
  radius: 14,
  max: 1.8,
  edge: 1.1,
  feather: 0.3,
  spinCount: 8,
  spinEvery: [1500, 2500],
  spinTime: 1000
};

const PAGES = [{ y: 0 }, { y: 1 }, { y: 2 }, { y: 3 }, { y: 4 }];


// ===== 元素 =====
const book = $('book');
const sheets = document.querySelectorAll('.sheet');
const cdEl = $('cd');
const goodsEl = $('goods');
const wipe = $('wipe');
const wipeFill = $('wipeFill');
const bag = $('bag');
const flash = $('flash');
const gallery = $('gallery');
const det = $('detail');
const dfig = $('dfig');
const cardEl = $('card');
const cv = $('scratch');
const ctx = cv.getContext('2d');
const starsEl = $('stars');
const navItems = [...document.querySelectorAll('.nav_item')];
const caption = document.querySelector('.caption');

const dots = caption.appendChild(document.createElement('div'));
dots.className = 'dots';
dots.innerHTML = '<i></i>'.repeat(4);   // 點的數量


// ===== 書本翻頁 =====
const total = sheets.length;
let flipped = 0;
let drag = null;

function render(moving) {
  sheets.forEach((sheet, i) => {
    if (i < flipped) {
      sheet.style.transform = 'rotateY(-180deg)';
      sheet.style.zIndex = i + 1;
    } else {
      sheet.style.transform = 'rotateY(0deg)';
      sheet.style.zIndex = total - i;
    }
    if (i === moving) sheet.style.zIndex = 100;
  });
  [...dots.children].forEach((d, i) =>
    d.classList.toggle('on', i === Math.min(flipped, dots.children.length) - 1));
  book.classList.toggle('closed', flipped === 0);
  document.body.classList.toggle('opened', flipped > 0);
}

function flip(dir) {
  const target = flipped + dir;
  if (target < 0 || target > total) return;

  const moving = dir > 0 ? flipped : flipped - 1;
  flipped = target;
  render(moving);
  setTimeout(() => render(), 800);
}



book.addEventListener('pointerdown', (e) => {
  const rect = book.getBoundingClientRect();
  const dir = (e.clientX - rect.left > rect.width / 2) ? 1 : -1;

  if (dir > 0 && flipped >= total) return;
  if (dir < 0 && flipped <= 0) return;

  const index = dir > 0 ? flipped : flipped - 1;
  drag = {
    dir: dir,
    sheet: sheets[index],
    startX: e.clientX,
    half: rect.width / 2,
    progress: 0,
    moved: false
  };
  book.setPointerCapture(e.pointerId);
});

book.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.startX;
  if (Math.abs(dx) > 6) drag.moved = true;
  if (!drag.moved) return;

  const amount = drag.dir > 0 ? -dx : dx;
  drag.progress = Math.max(0, Math.min(1, amount / drag.half));

  const angle = drag.dir > 0
    ? -180 * drag.progress
    : -180 + 180 * drag.progress;

  drag.sheet.classList.add('dragging');
  drag.sheet.style.zIndex = 100;
  drag.sheet.style.transform = 'rotateY(' + angle + 'deg)';
});

function endDrag() {
  if (!drag) return;
  const d = drag;
  drag = null;
  d.sheet.classList.remove('dragging');

  if (!d.moved || d.progress > 0.35) {
    flip(d.dir);
  } else {
    d.sheet.style.transform = 'rotateY(' + (d.dir > 0 ? 0 : -180) + 'deg)';
    setTimeout(() => render(), 800);
  }
}

book.addEventListener('pointerup', endDrag);
book.addEventListener('pointercancel', endDrag);

render();


// ===== CD =====
let hero = null;
let returning = false;
let discCX = 0, discCY = 0;

cdEl.addEventListener('click', () => {
  if (flipped === total) takeCD();
});

function takeCD() {
  const r = cdEl.getBoundingClientRect();

  const fly = document.createElement('div');
  fly.className = 'fly';
  const disc = cdEl.cloneNode(true);
  disc.removeAttribute('id');
  fly.appendChild(disc);
  document.body.appendChild(fly);

  const b = disc.getBoundingClientRect();
  discCX = b.left + b.width / 2;
  discCY = b.top + b.height / 2;
  const dx = r.left + r.width / 2 - discCX;
  const dy = r.top + r.height / 2 - discCY;
  const s = r.width / b.width;

  cdEl.style.visibility = 'hidden';
  book.classList.add('out');
  goodsPop(discCX, discCY, 700);

  const anim = disc.animate([
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' },
    { transform: 'translate(0,0) scale(1) rotate(360deg)' }
  ], { duration: 1700, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });

  anim.onfinish = () => {
    anim.cancel();
    spin(disc);
  };
}

function spin(disc) {
  const base = 24;
  const TILT = 42;
  let angle = 0;
  let speed = base;
  let tiltX = 0, tiltY = 0;
  let mx = 0, my = 0;
  let dragging = false;
  let lastAngle = 0, lastTime = 0;
  let last = performance.now();
  let stopped = false;

  function angleOf(e) {
    const r = disc.getBoundingClientRect();
    return Math.atan2(
      e.clientY - (r.top + r.height / 2),
      e.clientX - (r.left + r.width / 2)
    ) * 180 / Math.PI;
  }

  function onMove(e) {
    mx = e.clientX / innerWidth * 2 - 1;
    my = e.clientY / innerHeight * 2 - 1;
    if (!dragging) return;
    const now = performance.now();
    const newAngle = angleOf(e);
    let diff = newAngle - lastAngle;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    angle += diff;
    speed = diff / Math.max(1, now - lastTime) * 1000;
    lastAngle = newAngle;
    lastTime = now;
  }
  window.addEventListener('pointermove', onMove);

  function release() {
    dragging = false;
    disc.style.cursor = 'grab';
  }

  disc.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastAngle = angleOf(e);
    lastTime = performance.now();
    disc.setPointerCapture(e.pointerId);
    disc.style.cursor = 'grabbing';
  });
  disc.addEventListener('pointerup', release);
  disc.addEventListener('pointercancel', release);

  hero = {
    disc: disc,
    get: () => ({ angle: angle, tiltX: tiltX, tiltY: tiltY }),
    stop: () => {
      stopped = true;
      window.removeEventListener('pointermove', onMove);
    }
  };
  makeBackButton();

  function loop(now) {
    if (stopped) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (!dragging) {
      angle += speed * dt;
      speed += (base - speed) * Math.min(1, dt * 0.8);
    } else if (now - lastTime > 80) {
      speed *= 0.9;
    }
    speed = Math.max(-2500, Math.min(2500, speed));

    tiltX += (my * TILT - tiltX) * 0.08;
    tiltY += (-mx * TILT - tiltY) * 0.08;

    disc.style.transform =
      'rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) rotateZ(' + angle + 'deg)';
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function makeBackButton() {
  const b = document.createElement('button');
  b.className = 'cdback';
  b.id = 'cdback';
  b.textContent = 'Back';
  b.addEventListener('click', returnToBook);
  document.body.appendChild(b);
}

function returnToBook() {
  if (!hero || returning) return;
  returning = true;

  const state = hero.get();
  const disc = hero.disc;
  const fly = disc.parentNode;
  hero.stop();
  hero = null;
  $('cdback').remove();

  book.style.transition = 'opacity .7s ease .4s, filter .7s ease .4s';
  book.classList.remove('out');

  const r = cdEl.getBoundingClientRect();
  const dx = r.left + r.width / 2 - discCX;
  const dy = r.top + r.height / 2 - discCY;
  const s = r.width / disc.offsetWidth;
  goodsHide(discCX, discCY);

  const anim = disc.animate([
    { transform: 'translate(0,0) scale(1) rotateX(' + state.tiltX + 'deg) rotateY(' + state.tiltY + 'deg) rotateZ(' + state.angle + 'deg)' },
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotateX(0deg) rotateY(0deg) rotateZ(' + (state.angle - 200) + 'deg)' }
  ], { duration: 1400, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' });

  anim.onfinish = () => {
    fly.remove();
    cdEl.style.visibility = '';
    book.style.transition = '';
    returning = false;
  };
}


// ===== 小卡與貼紙（CD 旁邊）=====
function goodsPop(cx, cy, delay) {
  goodsEl.classList.add('on');

  goodsEl.querySelectorAll('.good_img').forEach((img, i) => {
    const r = img.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = cy - (r.top + r.height / 2);
    const rot = i === 0 ? -30 : 30;

    img.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0.25) rotate(' + rot + 'deg)', opacity: 0 },
      { transform: 'none', opacity: 1 }
    ], { duration: 1000, delay: delay, easing: 'cubic-bezier(.34,1.45,.64,1)', fill: 'backwards' });
  });

  goodsEl.querySelectorAll('.good_label').forEach((l) => {
    l.animate([
      { opacity: 0, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'none' }
    ], { duration: 500, delay: delay + 900, easing: 'ease-out', fill: 'backwards' });
  });
}

function goodsHide(cx, cy) {
  goodsEl.getAnimations({ subtree: true }).forEach((a) => a.cancel());

  const imgs = goodsEl.querySelectorAll('.good_img');
  let done = 0;
  imgs.forEach((img, i) => {
    const r = img.getBoundingClientRect();
    const dx = cx - (r.left + r.width / 2);
    const dy = cy - (r.top + r.height / 2);
    const rot = i === 0 ? -30 : 30;

    img.animate([
      { transform: 'none', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0.25) rotate(' + rot + 'deg)', opacity: 0 }
    ], { duration: 800, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' })
      .onfinish = () => {
        if (++done === imgs.length) {
          goodsEl.getAnimations({ subtree: true }).forEach((a) => a.cancel());
          goodsEl.classList.remove('on');
        }
      };
  });

  goodsEl.querySelectorAll('.good_label').forEach((l) => {
    l.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
  });
}

document.querySelectorAll('.good_img').forEach((box) => {
  const tilt = box.querySelector('.tilt');
  if (!tilt) return;
  const MAX = 18;

  box.addEventListener('pointermove', (e) => {
    const r = box.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.setProperty('--rx', ny * MAX * 2 + 'deg');
    tilt.style.setProperty('--ry', -nx * MAX * 2 + 'deg');
  });
  box.addEventListener('pointerleave', () => {
    tilt.style.setProperty('--rx', '0deg');
    tilt.style.setProperty('--ry', '0deg');
  });
});


// ===== 換頁 =====
function drawWipe() {
  const H = innerHeight, W = innerWidth, A = H * WIPE.amp;
  const p = Math.max(0, Math.min(1, scrollY / H));
  const pts = [], bpts = [];

  for (let i = 0; i <= WIPE.points; i++) {
    const t = i / WIPE.points;
    const noise = (
      Math.sin(t * 7 + p * 9) * 0.5 +
      Math.sin(t * 17 - p * 14) * 0.35 +
      Math.sin(t * 31 + p * 5) * 0.25
    ) / 1.1;
    const y = (1 - p) * (H + 2 * A + 2 * WIPE.soft) - A - WIPE.soft + noise * A;
    pts.push((t * W).toFixed(1) + 'px ' + (y + WIPE.lag).toFixed(1) + 'px');
    bpts.push((t * (W + 2 * WIPE.pad)).toFixed(1) + 'px ' + (y + WIPE.pad).toFixed(1) + 'px');
  }

  wipe.style.clipPath = 'polygon(' + pts.join(',') + ',100% 100%,0 100%)';
  wipeFill.style.clipPath = 'polygon(' + bpts.join(',') + ',100% 100%,0 100%)';
}

addEventListener('scroll', drawWipe, { passive: true });
addEventListener('resize', drawWipe);
drawWipe();


// ===== 紙袋 =====
let hits = 0;
let locked = false;

function burst(x, y, count) {
  const colors = ['#c9a074', '#a9784a', '#e2c49a', '#8a5d36'];
  const big = count > 30;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('i');
    const size = rand(5, big ? 22 : 14);
    const ang = rand(0, 6.283);
    const dist = (big ? 300 : 150) * rand(0.4, 1);
    s.className = 'shard';
    s.style.cssText =
      'left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size +
      'px;background:' + colors[i % colors.length];
    document.body.appendChild(s);
    s.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: 'translate(' + Math.cos(ang) * dist + 'px,' + (Math.sin(ang) * dist + 170) + 'px) rotate(' + rand(-360, 360) + 'deg)', opacity: 0 }
    ], { duration: rand(700, 1400), easing: 'cubic-bezier(.2,.6,.4,1)' })
      .onfinish = () => s.remove();
  }
}

bag.addEventListener('click', (e) => {
  if (locked) return;
  hits++;

  if (hits < BAG.hits) {
    const h = hits;
    bag.animate([
      { transform: 'none' },
      { transform: 'translate(' + -6 * h + 'px,0) rotate(' + -2 * h + 'deg)' },
      { transform: 'translate(' + 6 * h + 'px,0) rotate(' + 2 * h + 'deg)' },
      { transform: 'none' }
    ], { duration: 380 });
    burst(e.clientX, e.clientY, 14);
    bag.style.filter = GLOW[h - 1];
  } else {
    explode();
  }
});

function explode() {
  locked = true;
  const r = bag.getBoundingClientRect();

  bag.style.filter = GLOW[2];
  burst(r.left + r.width / 2, r.top + r.height / 2, 70);

  flash.animate([
    { opacity: 0 },
    { opacity: 1, offset: 0.3 },
    { opacity: 1, offset: 0.5 },
    { opacity: 0 }
  ], { duration: 2200, easing: 'ease-in-out' });

  setTimeout(() => {
    bag.style.display = 'none';
    gallery.classList.add('on');
    layout();
    setTitle(FIGS[cur].name, gtitle, 0.9);
  }, 800);
}


// ===== 角色選擇 =====
const gtitle = document.createElement('div');
gtitle.className = 'dtitle gtitle';
gallery.appendChild(gtitle);

let cur = 0;
let moved = false;

function setTitle(name, el = $('dtitle'), base = 0.9) {
  el.innerHTML = '';
  el.style.setProperty('--base', base + 's');
  [...name].forEach((ch, i) => {
    const s = document.createElement('span');
    s.style.setProperty('--i', i);
    s.textContent = ch === ' ' ? '\u00a0' : ch;
    el.appendChild(s);
  });
}

const figs = FIGS.map((f, i) => {
  const el = document.createElement('div');
  const circle = document.createElement('div');
  const btn = document.createElement('button');
  el.className = 'fig';
  circle.className = 'circle';
  btn.className = 'fig_btn';
  if (f.img) circle.style.backgroundImage = 'url("' + f.img + '")';
    circle.style.scale = f.size;
  btn.textContent = f.name;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (i === cur) enter(i);
    else select(i);
  });
  el.addEventListener('click', () => {
    if (moved) return;          // 剛剛是滑動，不算點擊
    if (i === cur) enter(i);    // 點中間：進角色頁
    else select(i);             // 點旁邊：先移到中間
  });

  el.append(circle, btn);
  gallery.appendChild(el);
  return el;
});

function layout() {
  figs.forEach((el, i) => {
    let d = mod(i - cur);
    if (d > FIGS.length / 2) d -= FIGS.length;
    el.style.setProperty('--d', Math.max(-1.35, Math.min(1.35, d)));
    el.style.zIndex = d ? 1 : 3;
    el.classList.toggle('sel', d === 0);
    el.classList.toggle('hid', Math.abs(d) > 1);
  });
}

function select(i) {
  i = mod(i);
  if (i === cur) return;
  cur = i;
  layout();
  setTitle(FIGS[cur].name, gtitle, 0);
}

gallery.addEventListener('click', (e) => {
  if (e.target.closest('.arrow_prev')) select(cur - 1);
  if (e.target.closest('.arrow_next')) select(cur + 1);
});

let startX = null;
gallery.addEventListener('pointerdown', (e) => { startX = e.clientX; });
gallery.addEventListener('pointerup', (e) => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 50) {
    moved = true;
    select(cur + (dx < 0 ? 1 : -1));
    setTimeout(() => { moved = false; }, 0);
  }
});

layout();


// ===== 角色詳細頁 =====
let opened = -1;

function enter(i) {
  const f = FIGS[i];
  const s = figs[i].querySelector('.circle').getBoundingClientRect();
  opened = i;

  setBg($('dfigBase'), f.img);
  setBg($('dfigXray'), f.xray);
  setBg($('cardFront'), f.card);
    setBg($('cardText').parentElement, f.back);
  setBg($('cardTag'), f.tag);

  setTitle(f.name);
  $('infoChip').textContent = f.chip || '';
  $('infoText').textContent = f.text || '';
  $('cardText').textContent = f.back ? '' : CARD.back;
  cardEl.classList.remove('flip');

  det.classList.add('on');
  det.scrollTop = 0;
  gallery.classList.add('away');
  resetScratch();
  drawLines();

  const d = dfig.getBoundingClientRect();
  const k = s.width / d.width;
  const dx = s.left + s.width / 2 - d.left - d.width / 2;
  const dy = s.top + s.height / 2 - d.top - d.height / 2;
  dfig.animate([
    { transform: 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')' },
    { transform: 'translate(-50%,-50%)' }
  ], { duration: 900, easing: 'cubic-bezier(.3,1.15,.4,1)' });
}

function leave() {
  if (opened < 0) return;
  opened = -1;
  det.classList.remove('on');
  gallery.classList.remove('away');
}

$('back').addEventListener('click', leave);
addEventListener('keydown', (e) => { if (e.key === 'Escape') leave(); });

function drawLines() {
  const W = innerWidth, H = innerHeight;
  const fw = dfig.offsetWidth, fh = dfig.offsetHeight;
  const left = dfig.offsetLeft - fw / 2, top = dfig.offsetTop - fh / 2;
  const cw = $('cardWrap'), info = $('info'), chip = $('infoChip');
  let html = '';

  LINES.forEach((L) => {
    const end = [left + fw * L.x, top + fh * L.y];
    let pts;
    if (L.from === 'card') {
      const sx = cw.offsetLeft + cw.offsetWidth;
      const sy = cw.offsetTop - cw.offsetHeight / 2 + cardEl.offsetHeight / 2;
      pts = [[sx, sy], [sx + L.diag, sy], end];
    } else {
      const ix = info.offsetLeft + chip.offsetLeft + chip.offsetWidth / 2;
      const iy = info.offsetTop + chip.offsetTop;
      pts = [[ix, iy], [ix - L.diag, end[1]], end];
    }
    html += '<polyline pathLength="1" points="' + pts.map(p => p.join(',')).join(' ') + '"/>' +
            '<circle cx="' + end[0] + '" cy="' + end[1] + '" r="' + DOT + '"/>';
  });

  $('lines').setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  $('lines').innerHTML = html;
}

addEventListener('resize', () => { if (opened >= 0) drawLines(); });

/* 放大鏡 */
det.addEventListener('pointermove', (e) => {
  if (opened < 0) return;
  const r = dfig.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width;
  const ny = (e.clientY - r.top) / r.height;
  const inside = Math.abs(nx - HIT.cx) <= HIT.w / 2 && Math.abs(ny - HIT.cy) <= HIT.h / 2;
  dfig.classList.toggle('hover', inside);
  det.classList.toggle('nocursor', inside);
  if (inside) {
    dfig.style.setProperty('--mx', nx * dfig.offsetWidth + 'px');
    dfig.style.setProperty('--my', ny * dfig.offsetHeight + 'px');
  }
});

det.addEventListener('pointerleave', () => {
  dfig.classList.remove('hover');
  det.classList.remove('nocursor');
});

/* 小卡翻面 */
const flipCard = () => cardEl.classList.toggle('flip');
$('cardFront').addEventListener('click', flipCard);
$('flipBtn').addEventListener('click', flipCard);

/* 刮刮卡 */
let scratchPos = null;

function resetScratch() {
  const p = cv.parentElement;
  cv.width = p.offsetWidth;
  cv.height = p.offsetHeight;
  cv.style.opacity = 1;
  cv.style.pointerEvents = 'auto';
  ctx.globalCompositeOperation = 'source-over';

  const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
  g.addColorStop(0, '#c9ccd3');
  g.addColorStop(0.5, '#eceef2');
  g.addColorStop(1, '#a9adb7');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, cv.width, cv.height);

  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = 'rgba(255,255,255,' + rand(0.1, 0.35) + ')';
    ctx.fillRect(rand(0, cv.width), rand(0, cv.height), 2, 2);
  }
}

function spot(e) {
  const r = cv.getBoundingClientRect();
  return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height];
}

function erase(a, b) {
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = 34;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.stroke();
}

function checkScratch() {
  const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
  let cleared = 0, count = 0;
  for (let i = 3; i < data.length; i += 160) {
    count++;
    if (data[i] < 128) cleared++;
  }
  if (cleared / count > 0.5) {
    cv.style.opacity = 0;
    cv.style.pointerEvents = 'none';
  }
}

cv.addEventListener('pointerdown', (e) => {
  scratchPos = spot(e);
  cv.setPointerCapture(e.pointerId);
  erase(scratchPos, scratchPos);
});

cv.addEventListener('pointermove', (e) => {
  if (!scratchPos) return;
  const p = spot(e);
  erase(scratchPos, p);
  scratchPos = p;
});

cv.addEventListener('pointerup', () => {
  scratchPos = null;
  checkScratch();
});


// ===== 星星背景 =====
let starList = [];
const mouse = { x: -9999, y: -9999 };

function buildStars() {
  starsEl.innerHTML = '';
  starList = [];
  const vw = innerWidth / 100, gap = STAR.gap * vw, size = STAR.size * vw;
  starsEl.style.setProperty('--star', size + 'px');

  const yBottom = innerHeight - size * 0.6;
  let rows = [];
  for (let r = 0, y = yBottom; y > -size; r++, y = yBottom - r * STAR.rowStep * vw) rows.push(y);
  rows = rows.slice(0, rows.length - STAR.skipTop);

  rows.forEach((y, r) => {
    const off = (r % 2) * gap / 2;
    for (let x = off; x < innerWidth + gap; x += gap) {
      const el = document.createElement('div');
      const inner = document.createElement('i');
      el.className = 'star';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.appendChild(inner);
      starsEl.appendChild(el);
      starList.push({ el, inner, x, y, s: 1, spinning: false });
    }
  });
}

function targetScale(d) {
  const t = d / (STAR.radius * innerWidth / 100);
  if (t < 1) return STAR.edge + (STAR.max - STAR.edge) * Math.pow(1 - t, 1.5);
  if (t < 1 + STAR.feather) return 1 + (STAR.edge - 1) * (1 + STAR.feather - t) / STAR.feather;
  return 1;
}

function starLoop() {
  if (scrollY < innerHeight * 0.95 || scrollY > innerHeight * 1.5) {
    starList.forEach((st) => {
      const d = Math.hypot(mouse.x - st.x, mouse.y - st.y);
      st.s += (targetScale(d) - st.s) * 0.15;
      st.el.style.transform = 'scale(' + st.s.toFixed(3) + ')';
    });
  }
  requestAnimationFrame(starLoop);
}

function spinRandomStar() {
  if(scrollY < innerHeight * 0.5 || scrollY > innerHeight * 1.5) {
    const idle = starList.filter((st) => !st.spinning);
    for (let k = 0; k < STAR.spinCount && idle.length; k++) {
      const st = idle.splice(Math.floor(Math.random() * idle.length), 1)[0];
      st.spinning = true;
      st.inner.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
        { duration: STAR.spinTime, easing: 'cubic-bezier(.22,1,.36,1)' }
      ).onfinish = () => { st.spinning = false; };
    }
  }
  setTimeout(spinRandomStar, rand(STAR.spinEvery[0], STAR.spinEvery[1]));
}

addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
document.documentElement.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
addEventListener('resize', buildStars);

buildStars();
starLoop();
spinRandomStar();


// ===== 導覽列與說明文字 =====
let navIdx = 0;

function moveBar() {
  const a = navItems[navIdx], bar = $('navBar');
  bar.style.width = a.offsetWidth + 'px';
  bar.style.transform = 'translateX(' + a.offsetLeft + 'px)';
}

const pageTag = document.body.appendChild(document.createElement('div'));
pageTag.className = 'page_tag';

function setNav(i) {
  const a = navItems[i];
  const name = a.querySelector('span').textContent;
  document.body.dataset.title = name;
  pageTag.innerHTML = '<b><img src="' + a.querySelector('.ic.b').getAttribute('src') + '" alt="">' + name + '</b>';
  navIdx = i;
  navItems.forEach((x, k) => x.classList.toggle('active', k === i));
  moveBar();
}

navItems.forEach((a, i) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    go(i);
  });
});

$('navLogo').addEventListener('click', (e) => {
  e.preventDefault();
  go(0);
});

function showPage() {
  const n = Math.max(0, Math.min(4, Math.round(scrollY / innerHeight)));
  setNav(n);
  $('playPage').classList.toggle('show', n === 2);
  $('photoPage').classList.toggle('show', n === 3);
  $('musicPage').classList.toggle('show', n === 4);
  if (n !== 3 && $('photoPage').classList.contains('shoot')) exitShoot();  // 離開就關鏡頭
  const host = n === 2 ? $('playPage') : n === 3 ? $('photoPage') : n === 4 ? $('musicPage') : document.body;
  if (starsEl.parentElement !== host) host.prepend(starsEl);
}
addEventListener('scroll', showPage, { passive: true });
showPage();

addEventListener('resize', moveBar);
document.fonts.ready.then(moveBar);
moveBar();

document.body.appendChild(caption);

function placeCaption() {
  caption.style.top = (book.getBoundingClientRect().bottom + 18) + 'px';
}

addEventListener('resize', placeCaption);
placeCaption();

// ===== 心動玩樂 =====
const LINK1 = 'https://x.com/nctwishofficial/status/2103409197002146265?a=lF3Woojzvb99P2okoQ4&s=46';
const LINK2 = 'https://weverse.io/nctwish/media/2-180713192';
const LINK3 = 'https://youtu.be/zRVbeQJ95dM?si=ZMigte4h36oyY6gY';
let playSwiped = false;   // 分辨「滑動」和「點擊」
const PLAYS = [
  { key: 'pitapat', color: 'blue', glow: '#3ee8ff',url: LINK1,
    title: '輸入你和心儀成員的名字，\n一秒算算你們的「緣分契合度」！', text: '算完直接炸出專屬的悸動結果卡，附贈成員的小情話與\n偵探秘密彩蛋，不截圖發社群炫耀一下根本說不過去！' },
  { key: 'wishpedia', color: 'pink', glow: '#ff6fbb',url: LINK2,
    title: '化身 NCT WISH 的限定特務！',
    text: '這個網站直接把「維基百科」變成你的偵探檔案庫。\n只要在搜尋欄敲入秘密關鍵字或到處瞎點，就能解鎖成\n員們的機密檔案、神秘暗號與隱藏宣傳日程！' },
  { key: 'ispycall', color: 'blue', glow: '#3ee8ff', title: '「喂，是特務嗎？」',url: LINK3, text: '結合「偵探情境通話」的互動體驗。粉絲進入網站後，\n可以模擬撥打或接聽來自 NCT WISH 成員（SION、RIKU、YUSHI、\nJAEHEE、RYO、SAKUYA）的語音電話，聽取成員們錄製的秘密留言與提示。' }
];
let playCur = 1;      // 一開始中間是哪張（從 0 數）
let playX = null;

const playCards = PLAYS.map((p, i) => {
  const b = document.createElement('button');
  b.className = 'play_card';
  b.style.setProperty('--glow', p.glow);
  b.setAttribute('aria-label', p.key);
  b.innerHTML = '<span class="play_base"></span>' +
    '<span class="play_clip"><span class="play_folder"></span></span>' +
    '<span class="play_label"></span>';
  setBg(b.querySelector('.play_base'), 'img/play_' + p.key + '.png');
  setBg(b.querySelector('.play_folder'), 'img/folder_' + p.color + '.png');
  setBg(b.querySelector('.play_label'), 'img/label_' + p.key + '.png');
  b.addEventListener('click', () => {
    if (playSwiped) return;
    if (i === playCur || matchMedia('(max-width: 700px)').matches) {
      window.open(p.url, '_blank', 'noopener');
    } else {
      showPlay(i);
    }
  });
  $('playList').appendChild(b);
    const info = document.createElement('div');
  info.className = 'm_info';
  info.innerHTML = '<h2>' + p.title + '</h2><p>' + p.text + '</p>';
  $('playList').appendChild(info);
  return b;
});

function showPlay(i) {
  playCur = Math.max(0, Math.min(PLAYS.length - 1, i));
  playCards.forEach((el, k) => {
    const d = k - playCur;
    el.style.setProperty('--d', d);
    el.classList.toggle('sel', d === 0);
    el.classList.toggle('hid', Math.abs(d) > 1);
        setBg(el.querySelector('.play_label'), 'img/label_' + PLAYS[k].key + (d === 0 ? '_on' : '') + '.png');
  });
  $('playTitle').textContent = PLAYS[playCur].title;
  $('playText').textContent = PLAYS[playCur].text;
}
showPlay(playCur);

$('playList').addEventListener('pointerdown', (e) => { playX = e.clientX; playSwiped = false; });
$('playList').addEventListener('pointerup', (e) => {
  if (playX === null) return;
  const dx = e.clientX - playX;
  playX = null;
  if (Math.abs(dx) > 50) { playSwiped = true; showPlay(playCur + (dx < 0 ? 1 : -1)); }
});

// ===== 音樂分享 =====
const SONGS = [
  { name: 'We Own This Street', time: '03:10', src: 'music/1.mp3', cover: 'img/cover1.jpg' },
  { name: 'UPGRADE', time: '02:49', src: 'music/2.mp3', cover: 'img/cover2.jpg' },
  { name: 'Like A Dream (꿈결)', time: '03:14', src: 'music/3.mp3', cover: 'img/cover3.jpg' },
  { name: 'Hubble Time', time: '02:45', src: 'music/4.mp3', cover: 'img/cover4.jpg' },
  { name: 'Super Paper', time: '02:45', src: 'music/5.mp3', cover: 'img/cover5.jpg' }
];
const audio = new Audio();
let songCur = 2;

const songBtns = SONGS.map((s, i) => {
  const b = document.createElement('button');
  b.className = 'song';
  b.innerHTML = '<span>' + s.name + '</span><small>' + s.time + '</small>';
  b.addEventListener('click', () => { loadSong(i); audio.play(); });
  $('songs').appendChild(b);
  return b;
});

function setBar(v) {
  $('seek').value = v;
  $('seek').style.setProperty('--p', v + '%');
}

function loadSong(i) {
  songCur = (i + SONGS.length) % SONGS.length;
  audio.src = SONGS[songCur].src;
  $('songName').textContent = SONGS[songCur].name;
  setBar(0);
  setBg($('cover'), SONGS[songCur].cover);
  songBtns.forEach((b, k) => b.classList.toggle('on', k === songCur));
}
loadSong(songCur);

$('songPrev').addEventListener('click', () => { loadSong(songCur - 1); setPlaying(true); });
$('songNext').addEventListener('click', () => { loadSong(songCur + 1); setPlaying(true); });
$('songPlay').addEventListener('click', () => { audio.paused ? audio.play() : audio.pause(); });
audio.addEventListener('play', () => $('songPlay').classList.add('playing'));
audio.addEventListener('pause', () => $('songPlay').classList.remove('playing'));
audio.addEventListener('ended', () => { loadSong(songCur + 1); setPlaying(true); });
audio.addEventListener('timeupdate', () => {
  if (audio.duration) setBar(audio.currentTime / audio.duration * 100);
});
$('seek').addEventListener('input', () => {
  const v = $('seek').value;
  setBar(v);
  if (audio.duration) audio.currentTime = v / 100 * audio.duration;
});
$('heart').addEventListener('click', () => $('heart').classList.toggle('on'));

// ===== 四格照相館 =====
const BGS = [   // thumb=下方選項小圖，strip=照片條底圖（含底部 logo）
  { thumb: 'img/bgopt_cyan.png',   strip: 'img/strip_cyan.png' },
  { thumb: 'img/bgopt_yellow.png', strip: 'img/strip_yellow.png' },
  { thumb: 'img/bgopt_green.png',  strip: 'img/strip_green.png' },
  { thumb: 'img/bgopt_pink.png',   strip: 'img/strip_pink.png' }
];
const STICKERS = ['img/stk1.png', 'img/stk2.png', 'img/stk3.png', 'img/stk4.png', 'img/stk5.png', 'img/stk6.png'];
const photo = { bg: 0, stk: 1, text: 'SAKUYA', font: "'ZCOOL QingKe HuangYou', sans-serif", color: '#cd8093', shots: Array(4).fill(null), n: 0 };

const strips = [0].map(() => {
  const s = document.createElement('div');
  s.className = 'strip';
     s.innerHTML = '<b class="slot"></b>'.repeat(4) + '<i class="st_txt st_top"></i><i class="st_txt st_bot"></i>';
  $('strips').appendChild(s);
  return s;
});

function renderStrips() {
  strips.forEach((s, n) => {
    s.style.setProperty('--bg', 'url("' + BGS[photo.bg].strip + '")');
    s.querySelectorAll('.st_txt').forEach((t) => {
      t.textContent = photo.text; t.style.color = photo.color; t.style.fontFamily = photo.font;
    });
    s.querySelectorAll('.slot').forEach((el, i) => setBg(el, photo.shots[n * 4 + i]));
  });
}

// ===== 下載四格照片 =====

function loadPhotoImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

async function downloadPhotoStrip() {

    if (photo.shots.length < 4 ||
        photo.shots.some(s => !s)) {
        alert('請先完成四張照片！');
        return;
    }

    const strip = strips[0];
    const rect = strip.getBoundingClientRect();

    const scale = 3;

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(rect.width * scale);
    canvas.height = Math.round(rect.height * scale);

    const ctx = canvas.getContext('2d');

    ctx.scale(scale, scale);

    // 1. 照片條背景
    const bg = await loadPhotoImage(BGS[photo.bg].strip);
    ctx.drawImage(bg, 0, 0, rect.width, rect.height);

    // 2. 四張照片
    const slots = [...strip.querySelectorAll('.slot')];

    for (let i = 0; i < 4; i++) {

        const img = await loadPhotoImage(photo.shots[i]);
        const r = slots[i].getBoundingClientRect();

        const x = r.left - rect.left;
        const y = r.top - rect.top;

        // cover 裁切
        const ratio = Math.max(
            r.width / img.width,
            r.height / img.height
        );

        const w = img.width * ratio;
        const h = img.height * ratio;

        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, r.width, r.height);
        ctx.clip();

        ctx.drawImage(
            img,
            x + (r.width - w) / 2,
            y + (r.height - h) / 2,
            w,
            h
        );

        ctx.restore();
    }

    // 3. 原本設定的文字
    const texts = strip.querySelectorAll('.st_txt');

    texts.forEach(el => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);

        ctx.font =
            `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;

        ctx.fillStyle = cs.color;
        ctx.textBaseline = 'top';

        ctx.fillText(
            el.textContent,
            r.left - rect.left,
            r.top - rect.top
        );
    });

    // 4. 使用者放置的貼紙
    const stickers = strip.querySelectorAll('.stk');

    for (const el of stickers) {

        const img = await loadPhotoImage(el.dataset.src);
        const r = el.getBoundingClientRect();

        ctx.drawImage(
            img,
            r.left - rect.left,
            r.top - rect.top,
            r.width,
            r.height
        );
    }

    // 5. 輸出 PNG
    canvas.toBlob(blob => {

        if (!blob) {
            alert('圖片輸出失敗，請再試一次。');
            return;
        }

        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'ISPY_PHOTO.png';

        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(url), 3000);

    }, 'image/png');
}

$('downloadPhoto').addEventListener(
    'click',
    downloadPhotoStrip
);


function buildOpts(box, list, key) {
  list.forEach((src, i) => {
    const b = document.createElement('button');
    b.className = 'opt';
    setBg(b, src);
    b.addEventListener('click', () => { photo[key] = i; markOpt(box, i); renderStrips(); });
    box.appendChild(b);
  });
  markOpt(box, photo[key]);
}
function markOpt(box, i) { [...box.children].forEach((b, k) => b.classList.toggle('sel', k === i)); }
buildOpts($('ppBg'), BGS.map((b) => b.thumb), 'bg');
function addSticker(src) {
  const el = document.createElement('i');
  el.className = 'stk';
  el.dataset.src = src;
  setBg(el, src);
  el.style.left = '50%'; el.style.top = '50%';
  strips[0].appendChild(el);

  const move = (e) => {
const s = strips[0];
const r = s.getBoundingClientRect();
    el.style.left = (e.clientX - r.left) / r.width * 100 + '%';
    el.style.top = (e.clientY - r.top) / r.height * 100 + '%';
  };
  const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
  });
  el.addEventListener('dblclick', () => el.remove());   // 點兩下刪除
}

STICKERS.forEach((src) => {
  const b = document.createElement('button');
  b.className = 'opt';
  setBg(b, src);
  b.addEventListener('click', () => addSticker(src.replace('.png', '_free.png')));
  $('ppSticker').appendChild(b);
});

// 分頁
const ptabs = [...document.querySelectorAll('.ptab')];
const pps = [$('ppBg'), $('ppSticker'), $('ppText')];
ptabs.forEach((t, i) => t.addEventListener('click', () => {
  ptabs.forEach((x, k) => x.classList.toggle('on', k === i));
  pps.forEach((p, k) => p.classList.toggle('on', k === i));
}));

// 文字
function textUpdate() {
  photo.text = $('txtInput').value;
  photo.font = $('txtFont').value;
  photo.color = $('txtColor').value;
  $('txtHex').textContent = photo.color.slice(1).toUpperCase();
  const p = $('txtPrev');
  p.textContent = photo.text; p.style.fontFamily = photo.font; p.style.color = photo.color;
  renderStrips();
}
['txtInput', 'txtFont', 'txtColor'].forEach((id) => $(id).addEventListener('input', textUpdate));
textUpdate();

// 拍照
let stream = null;
async function startCam() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    $('camVideo').srcObject = stream;
    $('camMsg').textContent = '';
  } catch (e) {
    $('camMsg').textContent = '請允許使用相機（要用 localhost 或 https 開啟）';
  }
}
function stopCam() {
  if (stream) stream.getTracks().forEach((t) => t.stop());
  stream = null;
  $('camVideo').srcObject = null;
}
function enterShoot() {
  $('downloadPhoto').disabled = true;
photo.shots = Array(4).fill(null);
photo.n = 0;
  renderStrips();
  $('photoPage').classList.add('shoot');
  
  startCam();
}
function exitShoot() {
  $('photoPage').classList.remove('shoot');
  stopCam();
}
$('shootBtn').addEventListener('click', enterShoot);
$('retake').addEventListener('click', () => {
    if (photo.n > 0) {
        photo.n--;
        photo.shots[photo.n] = null;

        $('downloadPhoto').disabled = true;

        renderStrips();
    }
});
$('nextShot').addEventListener('click', () => {    // 下一張：存下目前畫面
  const v = $('camVideo');
  if (!v.videoWidth) return;
  const slot = strips[0].querySelector('.slot');
  const ar = slot.offsetWidth / slot.offsetHeight;  // 依格子比例裁切
  let sw = v.videoWidth, sh = sw / ar;
  if (sh > v.videoHeight) { sh = v.videoHeight; sw = sh * ar; }
  const c = document.createElement('canvas');
  c.width = 640; c.height = Math.round(640 / ar);
  const g = c.getContext('2d');
  g.translate(c.width, 0); g.scale(-1, 1);          // 鏡像，跟畫面一致
  g.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh) / 2, sw, sh, 0, 0, c.width, c.height);
  photo.shots[photo.n++] = c.toDataURL('image/jpeg', .9);
  renderStrips();
if (photo.n >= 4) {
    $('downloadPhoto').disabled = false;
    exitShoot();
}               // 拍滿四張回到編輯畫面
});

// ===== 自訂鼠標 =====
const myCur = document.createElement('div');
myCur.id = 'myCursor';
myCur.innerHTML = '<img class="c_normal" src="img/cursor.png" alt="">' +
  '<img class="c_hover" src="img/cursor_hover.png" alt="">' +
  '<img class="c_click" src="img/cursor_click.png" alt="">';
document.body.appendChild(myCur);

const CLICKABLE = 'a, button, input, select, .book, .bag, .fig, .cd, .card_front, .good_img, #scratch';

addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  document.documentElement.classList.add('mycur');
  myCur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
  myCur.classList.toggle('hover', !!e.target.closest(CLICKABLE));
}, true);
addEventListener('pointerdown', () => myCur.classList.add('down'), true);
addEventListener('pointerup', () => myCur.classList.remove('down'), true);
addEventListener('pointercancel', () => myCur.classList.remove('down'), true);

// ===== 分頁轉場 =====
function setPlaying(on) { on ? audio.play().catch(() => {}) : audio.pause(); }

let busy = false, pending = null, wheelLast = 0;
const anim = (el, frames, time, delay = 0, easing = 'cubic-bezier(.7,0,.2,1)') =>
  el.animate(frames, { duration: time, delay, easing, fill: 'both' }).finished;
const make = (parent, cls) => parent.appendChild(Object.assign(document.createElement('div'), { className: cls }));

const TRANS = {
  0: { name: 'I SPY', build(box) {          // 翻書
    const p = make(box, 't_page');
    return {
      cover: () => { p.style.transformOrigin = 'right'; return anim(p, [{ transform: 'rotateY(90deg)' }, { transform: 'none' }], 550); },
      reveal: () => { p.style.transformOrigin = 'left'; return anim(p, [{ transform: 'none' }, { transform: 'rotateY(-90deg)' }], 650); }
    };
  } },
    1: { build(box) {                          // 愛心波浪由上蓋下
    const h = make(box, 't_heart');
    const edge = (y) => 'polygon(0 0,100% 0,' + Array.from({ length: 41 }, (_, i) =>
      (100 - i * 2.5) + '% ' + (y + Math.sin(i * .6) * 5) + '%').join(',') + ')';   // 5=波浪高度
    return {
      cover: () => anim(h, [{ clipPath: edge(-10) }, { clipPath: edge(110) }], 700),
      reveal: () => anim(h, [{ opacity: 1 }, { opacity: 0 }], 300)
    };
  } },
  2: { name: 'PLAY', build(box) {           // 資料夾
    const back = make(box, 't_back');
    const list = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const f = make(box, 't_folder');
      f.style.cssText = 'left:' + (c * 22 - 6) + 'vw;top:' + (r * 28 - 10) + 'vh;background-image:url(img/folder_' + ((r + c) % 2 ? 'pink' : 'blue') + '.png)';
      list.push({ f, wait: (3 - r) * 70 + c * 30 });
    }
    const up = [{ transform: 'translateY(130vh) rotate(8deg)' }, { transform: 'none' }];
    return {
      cover: () => Promise.all([anim(back, up, 500, 150), ...list.map((o) => anim(o.f, up, 450, o.wait))]),
      reveal: () => Promise.all([
        anim(back, [{ opacity: 1 }, { opacity: 0 }], 300, 200),
        ...list.map((o) => anim(o.f, [{ transform: 'none' }, { transform: 'translateY(130vh) rotate(-10deg)' }], 500, o.wait))
      ])
    };
  } },
  3: { build(box) {                          // 光圈快門
    const wrap = make(box, 't_iris');
    wrap.innerHTML = '<svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice">' +
      '<linearGradient id="blade" x2="1" y2="1"><stop stop-color="#5a3048"/><stop offset=".5" stop-color="#24121d"/><stop offset="1" stop-color="#3d1f31"/></linearGradient>' +
      '<polygon/>'.repeat(8) + '</svg>';
    const blades = wrap.querySelectorAll('polygon');
    const pt = (deg, len, from = [0, 0]) => [from[0] + Math.cos(deg * Math.PI / 180) * len, from[1] + Math.sin(deg * Math.PI / 180) * len];
    const draw = (p) => {                    // p：0=全開，1=全關
      const r = 135 * (1 - p), turn = p * 80;   // 80=旋轉角度
      blades.forEach((b, i) => {
        const a = i * 45 + turn, v0 = pt(a, r), v1 = pt(a + 45, r);
        b.setAttribute('points', [v0, v1, pt(a + 112.5, 400, v1), pt(a + 67.5, 400, v0)].join(' '));
      });
      wrap.style.setProperty('--v', Math.min(1, p * 3));
    };
    const tween = (from, to, time) => new Promise((done) => {
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.max(0, Math.min(1, (now - t0) / time));
        const e = k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
        draw(from + (to - from) * e);
        k < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
    draw(0);
    return {
      cover: () => tween(0, 1, 600),         // 600=關閉時間
      reveal: () => {
        anim(flash, [{ opacity: 0 }, { opacity: .8 }, { opacity: 0 }], 300);
        anim($('strips'), [{ transform: 'translateY(-40%)', clipPath: 'inset(100% 0 0 0)' }, { transform: 'none', clipPath: 'inset(0)' }], 900, 450, 'steps(12)')
          .then((a) => a.cancel());
        return tween(1, 0, 650);             // 650=打開時間
      }
    };
  } },
  4: { build(box) {                          // 長條往上飛
    const bars = Array.from({ length: 8 }, (_, i) => {
      const b = make(box, 't_bar');
      b.style.left = i * 12.5 + '%';
      return b;
    });
    const fly = (from, to) => Promise.all(bars.map((b, i) =>
      anim(b, [{ transform: 'translateY(' + from + ')' }, { transform: 'translateY(' + to + ')' }], 500, i * 50)));  // 500=飛行時間，50=每條時間差
    return { cover: () => fly('110%', '0%'), reveal: () => fly('0%', '-110%') };
  } }
};

function jump(n) {
  scrollTo({ top: n * innerHeight, behavior: 'instant' });
  drawWipe();
  showPage();
}

async function go(n) {
  if (busy) { pending = n; return; }        // 轉場中連點：記住最後一次
  const from = Math.round(scrollY / innerHeight);
  if (n === from || (from <= 1 && n <= 1)) { // 1↔2 頁維持原本波浪
    scrollTo({ top: n * innerHeight, behavior: 'smooth' });
    return;
  }
  const T = TRANS[n];
  if (!T || matchMedia('(prefers-reduced-motion: reduce)').matches) { jump(n); return; }

  busy = true;
  setNav(n);
  const box = make(document.body, 't_box');
  try {
    const t = T.build(box);
    await t.cover();
    document.body.classList.add('jumping');
    jump(n);                                 // 蓋住時才換頁
     await new Promise((r) => setTimeout(r, 120));
    await t.reveal();
  } finally {
    box.remove();
    document.body.classList.remove('jumping');
    busy = false;
    const next = pending;
    pending = null;
    if (next !== null && next !== n) go(next);
  }
}

addEventListener('wheel', (e) => {
  const fresh = Date.now() - wheelLast > 200;   // 一次滾動只算一次
  wheelLast = Date.now();
  if (!busy && (scrollY < innerHeight - 2 || (scrollY < innerHeight + 2 && e.deltaY < 0))) return;
  if (e.target.closest('#ppSticker')) return;   // 貼紙清單要能捲
  e.preventDefault();
  const n = Math.round(scrollY / innerHeight);
  const next = Math.max(0, Math.min(4, n + Math.sign(e.deltaY)));
  if (fresh && !busy && next !== n) go(next);
}, { passive: false });


// ===== 手機選單 =====
const menuBtn = $('menuBtn');
const navLinksEl = $('navLinks');
const mobileIcons = document.querySelector('.nav_icons').cloneNode(true);
mobileIcons.setAttribute('aria-label', '社群與快捷連結');
navLinksEl.appendChild(mobileIcons);

function closeMobileMenu() {
  document.body.classList.remove('menu');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.setAttribute('aria-expanded', 'false');
menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const opened = document.body.classList.toggle('menu');
  menuBtn.setAttribute('aria-expanded', String(opened));
});

// 只有點到真正的導覽項目才關閉選單；點選單空白處不會誤關。
navLinksEl.addEventListener('click', (e) => {
  if (e.target.closest('.nav_item')) closeMobileMenu();
});

// 點選面板外或按 Esc 可關閉選單。
document.addEventListener('pointerdown', (e) => {
  if (!document.body.classList.contains('menu')) return;
  if (e.target.closest('#navLinks, #menuBtn')) return;
  closeMobileMenu();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});
// ===== 手機版禁止手勢自主切換頁面 =====
if (window.matchMedia('(max-width: 700px)').matches) {

    let touchStartY = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchEndY - touchStartY;

        // 不執行任何頁面切換
        // 保留正常觸控操作
    }, { passive: true });

}