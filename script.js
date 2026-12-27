// Плавное появление при скролле
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Тонкий снег
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let width, height;
const flakes = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

for (let i = 0; i < 65; i++) {
  flakes.push({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.5,
    d: Math.random() * 0.5 + 0.18,
    drift: Math.random() * 0.35 - 0.175
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = 'rgba(255, 235, 240, 0.45)';
  ctx.beginPath();
  flakes.forEach((f) => {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    f.y += f.d;
    f.x += f.drift;
    if (f.y > height) { f.y = -4; f.x = Math.random() * width; }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  });
  ctx.fill();
  requestAnimationFrame(drawSnow);
}
drawSnow();

// Таймер до 2027
const targetDate = new Date('2027-01-01T00:00:00').getTime();
function updateCountdown() {
  const diff = targetDate - Date.now();
  if (diff <= 0) {
    document.getElementById('countdown-label').textContent = 'С Новым 2027 годом, Матвей';
    return;
  }
  document.getElementById('days').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
  document.getElementById('hours').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
  document.getElementById('minutes').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
  document.getElementById('seconds').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Треки
const tracks = [
  { title: 'Расстояние', artist: 'FACE' },
  { title: 'Далеко', artist: 'SODA LUV' },
  { title: 'Клюква', artist: 'PHARAOH' }
];
const tracksList = document.getElementById('tracks-list');
tracks.forEach((t) => {
  const q = encodeURIComponent(`${t.artist} ${t.title}`);
  const a = document.createElement('a');
  a.className = 'track-card';
  a.href = `https://music.yandex.ru/search?text=${q}`;
  a.target = '_blank';
  a.rel = 'noopener';
  a.innerHTML = `<div><div class="track-title">${t.title}</div><div class="track-artist">${t.artist}</div></div><span class="track-arrow">↗</span>`;
  tracksList.appendChild(a);
});

// Скретч-билет
const scratchCanvas = document.getElementById('scratch-canvas');
const sCtx = scratchCanvas.getContext('2d');
let isScratching = false;

function initScratch() {
  sCtx.globalCompositeOperation = 'source-over';
  const grad = sCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
  grad.addColorStop(0, '#4a3c41');
  grad.addColorStop(0.5, '#7c6870');
  grad.addColorStop(1, '#3c3035');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);
  sCtx.fillStyle = '#f7eef0';
  sCtx.font = '500 18px Inter, sans-serif';
  sCtx.textAlign = 'center';
  sCtx.textBaseline = 'middle';
  sCtx.fillText('Потри здесь ✨', scratchCanvas.width / 2, scratchCanvas.height / 2);
  sCtx.globalCompositeOperation = 'destination-out';
}
initScratch();

function scratchAt(e) {
  if (!isScratching) return;
  const rect = scratchCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const x = (clientX - rect.left) * (scratchCanvas.width / rect.width);
  const y = (clientY - rect.top) * (scratchCanvas.height / rect.height);
  sCtx.beginPath();
  sCtx.arc(x, y, 22, 0, Math.PI * 2);
  sCtx.fill();
}

scratchCanvas.addEventListener('mousedown', (e) => { isScratching = true; scratchAt(e); });
window.addEventListener('mouseup', () => { isScratching = false; });
scratchCanvas.addEventListener('mousemove', scratchAt);
scratchCanvas.addEventListener('touchstart', (e) => { isScratching = true; scratchAt(e); }, { passive: true });
window.addEventListener('touchend', () => { isScratching = false; });
scratchCanvas.addEventListener('touchmove', scratchAt, { passive: true });
document.getElementById('reset-scratch-btn').addEventListener('click', initScratch);

// Записки в конверте
const notes = [
  '<p><strong>Матвей,</strong></p><p>Пусть 2027-й сотрёт любые километры. Даже когда мы далеко, я всё равно выбираю тебя.</p><p class="letter-sign">Твоя навсегда</p>',
  '<p><strong>Записка №2</strong></p><p>Если за окном холодно и играет «Расстояние» — просто знай, что мои мысли уже рядом с тобой.</p><p class="letter-sign">Обнимаю крепко</p>',
  '<p><strong>Записка №3</strong></p><p>Спасибо за каждый вечер, за смех и твоё тепло. В 2027-м сделаем ещё больше общих кадров.</p><p class="letter-sign">Люблю</p>'
];
let noteIndex = 0;
const envelopeWrapper = document.getElementById('envelopeWrapper');
const letterContent = document.getElementById('letter-content');
const noteCounter = document.getElementById('note-counter');

function renderNote() {
  letterContent.innerHTML = notes[noteIndex];
  noteCounter.textContent = `${noteIndex + 1} / ${notes.length}`;
}
renderNote();
envelopeWrapper.addEventListener('click', () => envelopeWrapper.classList.toggle('open'));
document.getElementById('prev-note-btn').addEventListener('click', () => {
  noteIndex = (noteIndex - 1 + notes.length) % notes.length;
  renderNote();
  envelopeWrapper.classList.add('open');
});
document.getElementById('next-note-btn').addEventListener('click', () => {
  noteIndex = (noteIndex + 1) % notes.length;
  renderNote();
  envelopeWrapper.classList.add('open');
});

// Мини-тест
const quizData = [
  { q: 'Кто самый лучший парень в 2026 году?', opts: ['Матвей', 'Очевидно Матвей', 'Все варианты выше'], reply: 'Ответ засчитан на 100%.' },
  { q: 'Что лучше всего греет зимой?', opts: ['Горячий чай', 'Твои объятия', 'Наш общий плейлист'], reply: 'Факт: всё вместе — идеальное комбо.' },
  { q: 'Что делаем сразу после встречи?', opts: ['Долго обнимаемся', 'Фоткаемся на память', 'Не отпускаем друг друга'], reply: 'Договорились. Без отговорок.' }
];
let quizStep = 0;
const quizQ = document.getElementById('quiz-question');
const quizOpts = document.getElementById('quiz-options');
const quizRes = document.getElementById('quiz-result');
const quizRestart = document.getElementById('quiz-restart');

function renderQuiz() {
  if (quizStep >= quizData.length) {
    quizQ.textContent = 'Результат: 3 из 3.';
    quizOpts.innerHTML = '';
    quizRes.textContent = 'Официально подтверждено: Матвей — лучший.';
    quizRestart.style.display = 'inline-block';
    return;
  }
  const item = quizData[quizStep];
  quizQ.textContent = item.q;
  quizRes.textContent = '';
  quizRestart.style.display = 'none';
  quizOpts.innerHTML = '';
  item.opts.forEach((opt) => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.textContent = opt;
    b.addEventListener('click', () => {
      quizRes.textContent = item.reply;
      setTimeout(() => { quizStep += 1; renderQuiz(); }, 650);
    });
    quizOpts.appendChild(b);
  });
}
renderQuiz();
quizRestart.addEventListener('click', () => { quizStep = 0; renderQuiz(); });

// Открой, когда...
const openWhenCards = [
  { label: 'Когда скучаешь', text: '«Закрой глаза — я уже иду к тебе в мыслях, а скоро буду и вживую.»' },
  { label: 'Когда тяжёлый день', text: '«Выдохни. Тебе не нужно быть сильным всё время, я на твоей стороне.»' },
  { label: 'Когда не спится', text: '«Включи «Далеко» или «Клюкву», представь наш уютный вечер и засыпай.»' },
  { label: 'Когда улыбаешься', text: '«Вот ради этого момента я и делала этот сайт.»' }
];
const openWhenGrid = document.getElementById('open-when-grid');
const openWhenViewer = document.getElementById('open-when-viewer');
openWhenCards.forEach((item) => {
  const btn = document.createElement('button');
  btn.className = 'open-when-btn';
  btn.textContent = item.label;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.open-when-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    openWhenViewer.textContent = item.text;
  });
  openWhenGrid.appendChild(btn);
});

// Баночка на 100 тёплых мелочей
const baseWarmNotes = [
  ['уют', 'Как ты завариваешь чай, когда за окном совсем мороз.'],
  ['расстояние', 'Твоё «доехала?» в сообщении, даже если мы на разных концах карты.'],
  ['смех', 'Тот момент, когда ты пытаешься сдержать улыбку, но всё равно сдаёшься.'],
  ['уют', 'Тёплый плед, приглушённый свет и ноль планов на утро.'],
  ['расстояние', 'Голосовые, которые хочется переслушивать перед сном.'],
  ['смех', 'Наши дурацкие шутки, понятные только нам двоим.'],
  ['уют', 'Как ты тянешься ко мне, даже когда уже почти спишь.'],
  ['расстояние', 'Обратный отсчёт до следующей встречи, который делает дни короче.'],
  ['смех', 'Твоя мимика, когда что-то пошло не по плану.'],
  ['уют', 'Запах твоей толстовки — лучший антистресс.']
];

const warmNotes = Array.from({ length: 100 }, (_, i) => {
  const [tag, text] = baseWarmNotes[i % baseWarmNotes.length];
  return {
    id: i + 1,
    tag,
    text: i < 10 ? text : `${text} (момент №${i + 1})`
  };
});

const JAR_STORAGE_KEY = 'matvey_jar_2027_v1';
let jarState = JSON.parse(localStorage.getItem(JAR_STORAGE_KEY) || 'null') || {
  opened: [],
  currentId: 1,
  filter: 'all'
};

const jarCountEl = document.getElementById('jar-opened-count');
const jarTagEl = document.getElementById('jar-note-tag');
const jarNumEl = document.getElementById('jar-note-num');
const jarTextEl = document.getElementById('jar-note-text');
const jarFillEl = document.getElementById('jar-fill');
const jarDrawBtn = document.getElementById('jar-draw-btn');
const jarCopyBtn = document.getElementById('jar-copy-btn');
const jarResetBtn = document.getElementById('jar-reset-btn');
const jarFilterBtns = document.querySelectorAll('#jar-filters .filter-btn');

function saveJarState() {
  localStorage.setItem(JAR_STORAGE_KEY, JSON.stringify(jarState));
}

function renderJar() {
  const current = warmNotes.find((n) => n.id === jarState.currentId) || warmNotes[0];
  jarCountEl.textContent = String(jarState.opened.length);
  jarTagEl.textContent = current.tag;
  jarNumEl.textContent = `Записка #${String(current.id).padStart(3, '0')}`;
  jarTextEl.textContent = current.text;
  jarFillEl.style.height = `${Math.max(12, Math.min(100, jarState.opened.length))}%`;
  jarFilterBtns.forEach((b) => b.classList.toggle('active', b.dataset.tag === jarState.filter));
}

jarDrawBtn.addEventListener('click', () => {
  const pool = jarState.filter === 'all'
    ? warmNotes
    : warmNotes.filter((n) => n.tag === jarState.filter);
  const unopened = pool.filter((n) => !jarState.opened.includes(n.id));
  const source = unopened.length ? unopened : pool;
  const picked = source[Math.floor(Math.random() * source.length)];

  jarState.currentId = picked.id;
  if (!jarState.opened.includes(picked.id)) jarState.opened.push(picked.id);
  saveJarState();
  renderJar();
});

jarCopyBtn.addEventListener('click', async () => {
  const current = warmNotes.find((n) => n.id === jarState.currentId) || warmNotes[0];
  try {
    await navigator.clipboard.writeText(`#${current.id}/100: ${current.text}`);
    jarCopyBtn.textContent = 'Скопировано';
  } catch {
    jarCopyBtn.textContent = 'Не удалось';
  }
  setTimeout(() => { jarCopyBtn.textContent = 'Скопировать'; }, 1400);
});

jarResetBtn.addEventListener('click', () => {
  jarState = { opened: [], currentId: 1, filter: jarState.filter };
  saveJarState();
  renderJar();
});

jarFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    jarState.filter = btn.dataset.tag;
    saveJarState();
    renderJar();
  });
});

renderJar();

// Купоны
const coupons = [
  { id: 'c1', title: 'Ужин на выбор', desc: 'Всё, что ты захочешь' },
  { id: 'c2', title: 'Ночной плейлист', desc: 'Кино и наш вайб' },
  { id: 'c3', title: 'Массаж 30 минут', desc: 'Полный перезапуск' },
  { id: 'c4', title: 'Любое желание', desc: 'Без лишних вопросов' }
];
const savedCoupons = JSON.parse(localStorage.getItem('ny2027_coupons') || '{}');
const couponsGrid = document.getElementById('coupons-grid');
function renderCoupons() {
  couponsGrid.innerHTML = '';
  coupons.forEach((c) => {
    const used = Boolean(savedCoupons[c.id]);
    const el = document.createElement('div');
    el.className = `coupon ${used ? 'used' : ''}`;
    el.innerHTML = `<div><strong>${c.title}</strong><small>${c.desc}</small></div><span class="status">${used ? 'Использован' : 'Доступен'}</span>`;
    el.addEventListener('click', () => {
      savedCoupons[c.id] = !savedCoupons[c.id];
      localStorage.setItem('ny2027_coupons', JSON.stringify(savedCoupons));
      renderCoupons();
    });
    couponsGrid.appendChild(el);
  });
}
renderCoupons();

// Мини-игра
const arena = document.getElementById('game-arena');
const startGameBtn = document.getElementById('start-game-btn');
const scoreEl = document.getElementById('game-score');
const timeEl = document.getElementById('game-time');
const bestEl = document.getElementById('game-best');
const secretEl = document.getElementById('game-secret');
let bestScore = Number(localStorage.getItem('ny2027_best') || 0);
bestEl.textContent = bestScore;
let gameTimer = null;
let spawnTimer = null;

function spawnSpark() {
  const spark = document.createElement('button');
  spark.className = 'spark';
  spark.style.left = `${14 + Math.random() * 72}%`;
  spark.style.top = `${16 + Math.random() * 68}%`;
  spark.addEventListener('click', () => {
    const next = Number(scoreEl.textContent) + 1;
    scoreEl.textContent = next;
    spark.remove();
    if (next >= 10) finishGame(true);
  });
  arena.appendChild(spark);
  setTimeout(() => spark.remove(), 1200);
}

function finishGame(won) {
  clearInterval(gameTimer);
  clearInterval(spawnTimer);
  arena.querySelectorAll('.spark').forEach((s) => s.remove());
  const finalScore = Number(scoreEl.textContent);
  if (finalScore > bestScore) {
    bestScore = finalScore;
    localStorage.setItem('ny2027_best', String(bestScore));
    bestEl.textContent = bestScore;
  }
  startGameBtn.style.display = 'inline-block';
  startGameBtn.textContent = 'Ещё раз';
  secretEl.textContent = won
    ? 'Секрет: в 2027-м тебя ждёт самый тёплый сюрприз от меня.'
    : 'Почти получилось — попробуй ещё раз.';
}

startGameBtn.addEventListener('click', () => {
  let timeLeft = 15;
  scoreEl.textContent = '0';
  timeEl.textContent = '15';
  secretEl.textContent = '';
  startGameBtn.style.display = 'none';
  spawnSpark();
  spawnTimer = setInterval(spawnSpark, 550);
  gameTimer = setInterval(() => {
    timeLeft -= 1;
    timeEl.textContent = String(timeLeft);
    if (timeLeft <= 0) finishGame(false);
  }, 1000);
});

// Причины
const reasons = [
  '«Матвей, с тобой даже тишина звучит правильно.»',
  '«За твоё чувство юмора, которое спасает в любой день.»',
  '«За твой голос — лучший антидот от расстояния.»',
  '«За то, что с тобой обычная ночь превращается в кино.»',
  '«За то, как рядом с тобой становится спокойно.»'
];
let lastReason = 0;
document.getElementById('reason-btn').addEventListener('click', () => {
  lastReason = (lastReason + 1) % reasons.length;
  document.getElementById('reason-text').textContent = reasons[lastReason];
});