// =============================================
// LIFE LADDER – THE ULTIMATE WEALTH SIMULATOR
// app.js — Game Engine
// =============================================

// ---- DATA ----
const CLASS_DATA = {
  poor: {
    label: 'POOR',
    startWealth: 47,
    incomeBase: 0,
    envTitle: 'SURVIVAL MODE',
    envSubtitle: 'Earn money, survive, and climb the ladder.',
    envBg: 'linear-gradient(135deg,#1a0f05 0%,#2a1a0a 50%,#0d0d0d 100%)',
    envColor: '#c47d3a',
    theme: 'poor',
    mission: { text: 'Work 5 jobs to survive the week', goal: 5 },
    actions: [
      { icon:'💼', label:'Find a Job', earn: 8, xp: 5 },
      { icon:'🍔', label:'Sell Burgers', earn: 3, xp: 2 },
      { icon:'🚲', label:'Delivery Bike', earn: 5, xp: 3 },
      { icon:'♻️', label:'Collect Cans', earn: 1, xp: 1 },
      { icon:'📱', label:'Gig App Task', earn: 12, xp: 8 },
      { icon:'🧹', label:'Clean Houses', earn: 15, xp: 10 },
    ],
    items: [
      { id:'bicycle',    icon:'🚲', name:'Bicycle',       price:50,     minClass:'poor' },
      { id:'phone',      icon:'📱', name:'Basic Phone',   price:120,    minClass:'poor' },
      { id:'meal',       icon:'🍛', name:'Meal',          price:5,      minClass:'poor' },
      { id:'jacket',     icon:'🧥', name:'Jacket',        price:30,     minClass:'poor' },
      { id:'bus',        icon:'🚌', name:'Bus Pass',      price:40,     minClass:'poor' },
      { id:'laptop',     icon:'💻', name:'Old Laptop',    price:300,    minClass:'poor' },
      { id:'car_basic',  icon:'🚗', name:'Basic Car',     price:5000,   minClass:'middle' },
      { id:'house',      icon:'🏠', name:'Small House',   price:30000,  minClass:'middle' },
      { id:'lux_car',    icon:'🏎️', name:'Luxury Car',    price:150000, minClass:'millionaire' },
      { id:'jet',        icon:'✈️', name:'Private Jet',   price:40000000, minClass:'billionaire' },
      { id:'island',     icon:'🏝️', name:'Private Island',price:500000000, minClass:'trillionaire' },
      { id:'rocket',     icon:'🚀', name:'Space Rocket',  price:5000000000, minClass:'infinity' },
    ],
  },
  middle: {
    label: 'MIDDLE CLASS',
    startWealth: 45000,
    incomeBase: 2,
    envTitle: 'STABILITY MODE',
    envSubtitle: 'Build savings, invest, and grow.',
    envBg: 'linear-gradient(135deg,#071525 0%,#0f2040 50%,#0a0a18 100%)',
    envColor: '#60a0ff',
    theme: 'middle',
    mission: { text: 'Invest $10,000 in stocks', goal: 10000 },
    actions: [
      { icon:'💻', label:'Remote Work',    earn: 200,  xp: 15 },
      { icon:'📊', label:'Stock Trade',    earn: 500,  xp: 30 },
      { icon:'🏠', label:'Rent Property',  earn: 1200, xp: 60 },
      { icon:'📚', label:'Online Course',  earn: 350,  xp: 25 },
      { icon:'🛒', label:'Sell Online',    earn: 150,  xp: 10 },
      { icon:'🤝', label:'Freelance Deal', earn: 800,  xp: 45 },
    ],
    items: [
      { id:'bicycle',    icon:'🚲', name:'Bicycle',       price:50,     minClass:'poor' },
      { id:'phone_sm',   icon:'📱', name:'Smartphone',    price:800,    minClass:'poor' },
      { id:'car_basic',  icon:'🚗', name:'Basic Car',     price:5000,   minClass:'middle' },
      { id:'house',      icon:'🏠', name:'Small House',   price:30000,  minClass:'middle' },
      { id:'vacation',   icon:'✈️', name:'Vacation',      price:3000,   minClass:'middle' },
      { id:'stocks',     icon:'📈', name:'Stock Bundle',  price:5000,   minClass:'middle' },
      { id:'lux_car',    icon:'🏎️', name:'Luxury Car',    price:150000, minClass:'millionaire' },
      { id:'office',     icon:'🏢', name:'Business Office',price:500000,minClass:'millionaire' },
      { id:'jet',        icon:'✈️', name:'Private Jet',   price:40000000, minClass:'billionaire' },
      { id:'yacht',      icon:'🛥️', name:'Yacht',         price:20000000, minClass:'billionaire' },
      { id:'island',     icon:'🏝️', name:'Private Island',price:500000000, minClass:'trillionaire' },
      { id:'rocket',     icon:'🚀', name:'Space Rocket',  price:5000000000, minClass:'infinity' },
    ],
  },
  millionaire: {
    label: 'MILLIONAIRE',
    startWealth: 2500000,
    incomeBase: 500,
    envTitle: 'GROWTH MODE',
    envSubtitle: 'Scale your business empire.',
    envBg: 'linear-gradient(135deg,#1a1500 0%,#2d2200 50%,#0d0a00 100%)',
    envColor: '#d4a017',
    theme: 'millionaire',
    mission: { text: 'Hire 10 employees and buy an office', goal: 10 },
    actions: [
      { icon:'💼', label:'Close Deal',      earn: 50000,    xp: 50 },
      { icon:'📈', label:'Portfolio Trade', earn: 100000,   xp: 80 },
      { icon:'🏢', label:'Rent Skyscraper', earn: 250000,   xp: 150 },
      { icon:'🤝', label:'Acquire Startup', earn: 500000,   xp: 300 },
      { icon:'🌍', label:'Global Meeting',  earn: 200000,   xp: 120 },
      { icon:'💎', label:'Luxury Sale',     earn: 75000,    xp: 60 },
    ],
    items: [
      { id:'car_basic',  icon:'🚗', name:'Basic Car',       price:5000,     minClass:'middle' },
      { id:'lux_car',    icon:'🏎️', name:'Luxury Car',      price:150000,   minClass:'millionaire' },
      { id:'office',     icon:'🏢', name:'Business Office', price:500000,   minClass:'millionaire' },
      { id:'mansion',    icon:'🏰', name:'Mansion',         price:5000000,  minClass:'millionaire' },
      { id:'yacht',      icon:'🛥️', name:'Yacht',           price:20000000, minClass:'billionaire' },
      { id:'jet',        icon:'✈️', name:'Private Jet',     price:40000000, minClass:'billionaire' },
      { id:'skyscraper', icon:'🏙️', name:'Skyscraper',     price:200000000,minClass:'billionaire' },
      { id:'island',     icon:'🏝️', name:'Private Island',  price:500000000,minClass:'trillionaire' },
      { id:'company',    icon:'🏭', name:'Buy a Company',   price:1000000000,minClass:'trillionaire' },
      { id:'rocket',     icon:'🚀', name:'Space Rocket',    price:5000000000,minClass:'infinity' },
    ],
  },
  billionaire: {
    label: 'BILLIONAIRE',
    startWealth: 5000000000,
    incomeBase: 100000,
    envTitle: 'EMPIRE MODE',
    envSubtitle: 'Control assets, markets, and the world.',
    envBg: 'linear-gradient(135deg,#0d0020 0%,#1a0035 50%,#05000d 100%)',
    envColor: '#bf59ff',
    theme: 'billionaire',
    mission: { text: 'Acquire 5 companies this month', goal: 5 },
    actions: [
      { icon:'🏭', label:'Acquire Company',   earn: 500000000,   xp: 200 },
      { icon:'📡', label:'Media Buyout',      earn: 200000000,   xp: 120 },
      { icon:'🌐', label:'Tech IPO',          earn: 1000000000,  xp: 500 },
      { icon:'⚡', label:'Energy Deal',       earn: 750000000,   xp: 350 },
      { icon:'🏙️', label:'Real Estate Empire',earn: 300000000,   xp: 180 },
      { icon:'🛸', label:'Space Contract',    earn: 2000000000,  xp: 800 },
    ],
    items: [
      { id:'lux_car',    icon:'🏎️', name:'Luxury Car',      price:150000,    minClass:'millionaire' },
      { id:'mansion',    icon:'🏰', name:'Mansion',          price:5000000,   minClass:'millionaire' },
      { id:'yacht',      icon:'🛥️', name:'Yacht',            price:20000000,  minClass:'billionaire' },
      { id:'jet',        icon:'✈️', name:'Private Jet',      price:40000000,  minClass:'billionaire' },
      { id:'skyscraper', icon:'🏙️', name:'Skyscraper',      price:200000000, minClass:'billionaire' },
      { id:'island',     icon:'🏝️', name:'Private Island',   price:500000000, minClass:'trillionaire' },
      { id:'company',    icon:'🏭', name:'Buy a Company',    price:1000000000,minClass:'trillionaire' },
      { id:'city',       icon:'🌆', name:'Own a City',       price:50000000000,minClass:'trillionaire' },
      { id:'rocket',     icon:'🚀', name:'Space Rocket',     price:5000000000, minClass:'infinity' },
      { id:'space_station',icon:'🛸',name:'Space Station',   price:200000000000,minClass:'infinity' },
    ],
  },
  trillionaire: {
    label: 'TRILLIONAIRE',
    startWealth: 2000000000000,
    incomeBase: 10000000,
    envTitle: 'WORLD CONTROL MODE',
    envSubtitle: 'Shape economies, cities, and civilizations.',
    envBg: 'linear-gradient(135deg,#001020 0%,#003040 50%,#000a10 100%)',
    envColor: '#00d4ff',
    theme: 'trillionaire',
    mission: { text: 'Launch 3 global infrastructure projects', goal: 3 },
    actions: [
      { icon:'🌆', label:'Buy a City',         earn: 10000000000,  xp: 300 },
      { icon:'🛸', label:'Launch Satellite',   earn: 5000000000,   xp: 200 },
      { icon:'⚡', label:'Global Energy Grid', earn: 20000000000,  xp: 600 },
      { icon:'🌍', label:'Control a Nation',   earn: 50000000000,  xp: 1000 },
      { icon:'🏗️', label:'Megaproject',        earn: 15000000000,  xp: 450 },
      { icon:'🧬', label:'Fund Bio-Tech',      earn: 8000000000,   xp: 350 },
    ],
    items: [
      { id:'jet',         icon:'✈️', name:'Private Jet',     price:40000000,    minClass:'billionaire' },
      { id:'island',      icon:'🏝️', name:'Private Island',  price:500000000,   minClass:'trillionaire' },
      { id:'company',     icon:'🏭', name:'Buy a Company',   price:1000000000,  minClass:'trillionaire' },
      { id:'city',        icon:'🌆', name:'Own a City',      price:50000000000, minClass:'trillionaire' },
      { id:'rocket',      icon:'🚀', name:'Space Rocket',    price:5000000000,  minClass:'infinity' },
      { id:'space_station',icon:'🛸',name:'Space Station',   price:200000000000,minClass:'infinity' },
      { id:'moon_base',   icon:'🌙', name:'Moon Base',       price:1000000000000,minClass:'infinity' },
      { id:'country',     icon:'🌍', name:'Buy a Country',   price:5000000000000,minClass:'infinity' },
    ],
  },
  infinity: {
    label: 'INFINITY WEALTH',
    startWealth: 1e18,
    incomeBase: 1e12,
    envTitle: 'LEGACY MODE',
    envSubtitle: 'Build civilizations. Create legacies beyond measure.',
    envBg: 'linear-gradient(135deg,#000 0%,#050015 30%,#001500 60%,#100000 100%)',
    envColor: '#ffffff',
    theme: 'infinity',
    mission: { text: 'Create a new city and 2 industries', goal: 3 },
    actions: [
      { icon:'🌆', label:'Found New City',      earn: 1e14, xp: 500 },
      { icon:'🚀', label:'Mars Colony',         earn: 5e14, xp: 1500 },
      { icon:'🌍', label:'Reshape Economy',     earn: 1e15, xp: 3000 },
      { icon:'🧬', label:'Engineer Evolution',  earn: 2e14, xp: 1000 },
      { icon:'⭐', label:'Star System Rights',  earn: 1e16, xp: 10000 },
      { icon:'∞',  label:'Infinite Expansion',  earn: 1e18, xp: 50000 },
    ],
    items: [
      { id:'rocket',        icon:'🚀', name:'Space Rocket',    price:5e9,   minClass:'infinity' },
      { id:'space_station', icon:'🛸', name:'Space Station',   price:2e11,  minClass:'infinity' },
      { id:'moon_base',     icon:'🌙', name:'Moon Base',       price:1e12,  minClass:'infinity' },
      { id:'country',       icon:'🌍', name:'Buy a Country',   price:5e12,  minClass:'infinity' },
      { id:'planet',        icon:'🪐', name:'Own a Planet',    price:1e15,  minClass:'infinity' },
      { id:'star',          icon:'⭐', name:'Name a Star',     price:1e16,  minClass:'infinity' },
      { id:'galaxy',        icon:'🌌', name:'Galaxy Rights',   price:1e18,  minClass:'infinity' },
      { id:'universe',      icon:'✨', name:'Universe Patent', price:1e22,  minClass:'infinity' },
    ],
  },
};

const CLASS_ORDER = ['poor','middle','millionaire','billionaire','trillionaire','infinity'];
const ACHIEVEMENTS = [
  { id:'first_action', icon:'⚡', name:'First Step',    desc:'Perform first action',            threshold: null },
  { id:'earn_1k',      icon:'💵', name:'Four Figures',  desc:'Earn $1,000 total',               threshold: 1000 },
  { id:'earn_1m',      icon:'💰', name:'Millionaire!',  desc:'Earn $1,000,000 total',           threshold: 1000000 },
  { id:'earn_1b',      icon:'🏛️', name:'Billionaire!',  desc:'Earn $1,000,000,000 total',       threshold: 1e9 },
  { id:'earn_1t',      icon:'🌆', name:'Trillionaire!', desc:'Earn $1,000,000,000,000 total',   threshold: 1e12 },
  { id:'purchase_5',   icon:'🛒', name:'Shopper',       desc:'Make 5 purchases',                threshold: null },
  { id:'level_5',      icon:'📈', name:'Rising Star',   desc:'Reach Level 5',                   threshold: null },
  { id:'level_10',     icon:'🏆', name:'Top Climber',   desc:'Reach Level 10',                  threshold: null },
];

// ---- STATE ----
let state = {
  currentClass: null,
  netWorth: 0,
  totalEarned: 0,
  totalSpent: 0,
  income: 0,
  level: 1,
  xp: 0,
  xpToNext: 100,
  itemsOwned: {},
  purchases: 0,
  actionsCount: 0,
  achievementsUnlocked: new Set(),
  missionProgress: 0,
  dailyClaimed: false,
  playSeconds: 0,
  qty: 1,
};

let incomeTimer = null;
let playTimer = null;
let displayedWealth = 0;
let wealthAnimFrame = null;

// ---- UTILITY ----
function formatMoney(n) {
  if (n === undefined || n === null || isNaN(n)) return '$0';
  if (n >= 1e18) return '$' + (n/1e18).toFixed(2) + 'Qi';
  if (n >= 1e15) return '$' + (n/1e15).toFixed(2) + 'Qa';
  if (n >= 1e12) return '$' + (n/1e12).toFixed(2) + 'T';
  if (n >= 1e9)  return '$' + (n/1e9).toFixed(2)  + 'B';
  if (n >= 1e6)  return '$' + (n/1e6).toFixed(2)  + 'M';
  if (n >= 1e3)  return '$' + (n/1e3).toFixed(1)  + 'K';
  return '$' + Math.floor(n).toLocaleString();
}

function formatTime(s) {
  const m = Math.floor(s/60), sec = s%60;
  return `${m}:${sec.toString().padStart(2,'0')}`;
}

function showToast(msg, type='') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

function showAchievement(ach) {
  const popup = document.getElementById('achievementPopup');
  document.getElementById('achIcon').textContent = ach.icon;
  document.getElementById('achName').textContent = ach.name;
  popup.classList.add('show');
  setTimeout(() => popup.classList.remove('show'), 4000);
}

// ---- PARTICLES ----
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random()-0.5)*0.3;
      this.vy = -Math.random()*0.5 - 0.1;
      this.size = Math.random()*1.5 + 0.3;
      this.alpha = Math.random()*0.5 + 0.1;
      this.color = Math.random() > 0.7 ? '#d4a017' : '#ffffff';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.alpha -= 0.001;
      if (this.y < 0 || this.alpha <= 0) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

// ---- TYPEWRITER ----
(function typewriter() {
  const el = document.getElementById('typedTagline');
  const phrases = [
    'From Zero to Infinity — Your Journey Begins.',
    'Every billionaire started with a single dollar.',
    'The ladder is yours. Climb it.',
  ];
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ci+1);
      ci++;
      if (ci === phrase.length) { deleting = true; setTimeout(tick, 2200); return; }
      setTimeout(tick, 55);
    } else {
      el.textContent = phrase.slice(0, ci-1);
      ci--;
      if (ci === 0) { deleting = false; pi = (pi+1) % phrases.length; setTimeout(tick, 400); return; }
      setTimeout(tick, 28);
    }
  }
  setTimeout(tick, 1200);
})();

// ---- CLASS SELECTION ----
document.querySelectorAll('.class-btn').forEach(btn => {
  btn.addEventListener('click', () => enterClass(btn.dataset.class));
});
document.getElementById('backBtn').addEventListener('click', exitGame);

function enterClass(cls) {
  const data = CLASS_DATA[cls];
  if (!data) return;

  // transition
  const overlay = document.getElementById('transitionOverlay');
  document.getElementById('transitionText').textContent = `Entering ${data.label}...`;
  overlay.classList.add('active');

  setTimeout(() => {
    initGame(cls);
    document.getElementById('landingScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');
    overlay.classList.remove('active');
  }, 1400);
}

function exitGame() {
  stopTimers();
  document.getElementById('gameScreen').classList.remove('active');
  document.getElementById('landingScreen').classList.add('active');
  document.body.className = '';
  state.currentClass = null;
}

// ---- INIT GAME ----
function initGame(cls) {
  const data = CLASS_DATA[cls];
  stopTimers();

  // Reset state
  state.currentClass = cls;
  state.netWorth = data.startWealth;
  state.totalEarned = data.startWealth;
  state.totalSpent = 0;
  state.income = data.incomeBase;
  state.level = 1;
  state.xp = 0;
  state.xpToNext = 100;
  state.itemsOwned = {};
  state.purchases = 0;
  state.actionsCount = 0;
  state.achievementsUnlocked = new Set();
  state.missionProgress = 0;
  state.dailyClaimed = false;
  state.playSeconds = 0;
  state.qty = 1;
  displayedWealth = data.startWealth;

  // Theme
  document.body.className = `theme-${data.theme}`;

  // Environment
  document.getElementById('envBg').style.background = data.envBg;
  document.getElementById('envTitle').textContent = data.envTitle;
  document.getElementById('envSubtitle').textContent = data.envSubtitle;

  // HUD
  document.getElementById('hudClassBadge').textContent = data.label;
  document.getElementById('hudClassBadge').style.background = `linear-gradient(135deg, ${data.envColor}88, ${data.envColor})`;
  updateHUD();

  // Render actions
  renderActions(data);

  // Render store
  renderStore(data);

  // Render missions
  document.getElementById('missionText').textContent = data.mission.text;
  updateMissionProgress(0);

  // Render achievements
  renderAchievements();

  // Daily reward
  document.getElementById('dailyRewardBtn').disabled = false;

  // Start timers
  if (data.incomeBase > 0) {
    incomeTimer = setInterval(() => {
      state.netWorth += state.income;
      state.totalEarned += state.income;
      animateWealth();
      updateHUD();
      checkAchievements();
    }, 1000);
  }
  playTimer = setInterval(() => {
    state.playSeconds++;
    document.getElementById('statPlayTime').textContent = formatTime(state.playSeconds);
  }, 1000);
}

function stopTimers() {
  clearInterval(incomeTimer);
  clearInterval(playTimer);
  if (wealthAnimFrame) cancelAnimationFrame(wealthAnimFrame);
  incomeTimer = null; playTimer = null; wealthAnimFrame = null;
}

// ---- RENDER ACTIONS ----
function renderActions(data) {
  const container = document.getElementById('actionButtons');
  container.innerHTML = '';
  data.actions.forEach(action => {
    const btn = document.createElement('button');
    btn.className = 'action-btn';
    btn.innerHTML = `<span>${action.icon}</span><span>${action.label}</span><span class="earn">+${formatMoney(action.earn)}</span>`;
    btn.addEventListener('click', () => performAction(action));
    container.appendChild(btn);
  });
}

function performAction(action) {
  state.netWorth += action.earn;
  state.totalEarned += action.earn;
  state.actionsCount++;
  gainXP(action.xp);
  animateWealth();
  updateHUD();

  // mission progress
  if (state.currentClass === 'poor' || state.currentClass === 'middle') {
    state.missionProgress = Math.min(state.missionProgress + 1, CLASS_DATA[state.currentClass].mission.goal);
    updateMissionProgress(state.missionProgress / CLASS_DATA[state.currentClass].mission.goal);
  }

  document.getElementById('statTotalEarned').textContent = formatMoney(state.totalEarned);
  showToast(`+${formatMoney(action.earn)} earned!`, 'success');

  if (state.actionsCount === 1) unlockAchievement('first_action');
  checkAchievements();
}

// ---- RENDER STORE ----
function renderStore(data) {
  const container = document.getElementById('storeItems');
  container.innerHTML = '';
  data.items.forEach(item => {
    const div = document.createElement('div');
    const classIdx = CLASS_ORDER.indexOf(state.currentClass);
    const itemClassIdx = CLASS_ORDER.indexOf(item.minClass);
    const locked = classIdx < itemClassIdx;
    const owned = state.itemsOwned[item.id] || 0;

    div.className = `store-item${locked ? ' locked' : ''}`;
    div.id = `item-${item.id}`;
    div.innerHTML = `
      ${locked ? '<span class="lock-icon">🔒</span>' : ''}
      <span class="store-item-icon">${item.icon}</span>
      <span class="store-item-name">${item.name}</span>
      <span class="store-item-price">${formatMoney(item.price)}</span>
      <span class="store-item-owned">Owned: ${owned}</span>
    `;
    if (!locked) {
      div.addEventListener('click', () => purchaseItem(item, div));
    }
    container.appendChild(div);
  });
}

function updateStoreItem(item) {
  const el = document.getElementById(`item-${item.id}`);
  if (!el) return;
  const owned = state.itemsOwned[item.id] || 0;
  const ownedEl = el.querySelector('.store-item-owned');
  if (ownedEl) ownedEl.textContent = `Owned: ${owned}`;
  // flash
  el.style.boxShadow = '0 0 20px rgba(212,160,23,0.6)';
  el.style.borderColor = 'var(--gold)';
  setTimeout(() => {
    el.style.boxShadow = '';
    el.style.borderColor = '';
  }, 600);
}

function purchaseItem(item, el) {
  if (el.classList.contains('locked')) {
    showToast(`🔒 Requires ${item.minClass.toUpperCase()} wealth class!`, 'error');
    return;
  }
  const totalCost = item.price * state.qty;
  if (state.netWorth < totalCost) {
    showToast(`Not enough! Need ${formatMoney(totalCost)}`, 'error');
    return;
  }
  state.netWorth -= totalCost;
  state.totalSpent += totalCost;
  state.itemsOwned[item.id] = (state.itemsOwned[item.id] || 0) + state.qty;
  state.purchases++;
  gainXP(Math.ceil(Math.log10(item.price + 1)) * 5);
  animateWealth();
  updateHUD();
  updateStoreItem(item);
  document.getElementById('statTotalSpent').textContent = formatMoney(state.totalSpent);
  document.getElementById('statPurchases').textContent = state.purchases;
  document.getElementById('statItemsOwned').textContent = Object.values(state.itemsOwned).reduce((a,b)=>a+b,0);
  showToast(`✅ Bought ${state.qty}× ${item.name}!`, 'gold');

  if (state.purchases >= 5) unlockAchievement('purchase_5');
  checkAchievements();
}

// ---- QUANTITY SELECTOR ----
document.querySelectorAll('.qty-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.qty-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.qty = parseInt(btn.dataset.qty);
  });
});

// ---- XP / LEVEL ----
function gainXP(amount) {
  state.xp += amount;
  while (state.xp >= state.xpToNext) {
    state.xp -= state.xpToNext;
    state.level++;
    state.xpToNext = Math.floor(state.xpToNext * 1.4);
    showToast(`🎉 LEVEL UP! You are now Level ${state.level}`, 'gold');
    if (state.level >= 5) unlockAchievement('level_5');
    if (state.level >= 10) unlockAchievement('level_10');
  }
  document.getElementById('hudLevel').textContent = state.level;
  const pct = (state.xp / state.xpToNext) * 100;
  document.getElementById('xpBar').style.width = pct + '%';
  document.getElementById('xpLabel').textContent = `XP: ${state.xp} / ${state.xpToNext}`;
}

// ---- MISSIONS ----
function updateMissionProgress(ratio) {
  const pct = Math.min(Math.round(ratio * 100), 100);
  document.getElementById('missionProgress').style.width = pct + '%';
  document.getElementById('missionPct').textContent = pct + '%';
  if (pct >= 100) showToast('🎯 Mission Complete! Well done!', 'gold');
}

// ---- HUD & NET WORTH ----
function updateHUD() {
  document.getElementById('hudNetWorth').textContent = formatMoney(state.netWorth);
  document.getElementById('hudIncome').textContent = formatMoney(state.income) + '/s';
  document.getElementById('hudLevel').textContent = state.level;
}

function animateWealth() {
  const target = state.netWorth;
  if (wealthAnimFrame) cancelAnimationFrame(wealthAnimFrame);
  function step() {
    const diff = target - displayedWealth;
    if (Math.abs(diff) < 1) { displayedWealth = target; updateHUD(); return; }
    displayedWealth += diff * 0.15;
    document.getElementById('hudNetWorth').textContent = formatMoney(displayedWealth);
    wealthAnimFrame = requestAnimationFrame(step);
  }
  step();
}

// ---- ACHIEVEMENTS ----
function unlockAchievement(id) {
  if (state.achievementsUnlocked.has(id)) return;
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach) return;
  state.achievementsUnlocked.add(id);
  renderAchievements();
  showAchievement(ach);
  showToast(`🏆 Achievement: ${ach.name}`, 'gold');
}

function checkAchievements() {
  ACHIEVEMENTS.forEach(ach => {
    if (ach.threshold !== null && state.totalEarned >= ach.threshold) {
      unlockAchievement(ach.id);
    }
  });
}

function renderAchievements() {
  const container = document.getElementById('achievementList');
  container.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = state.achievementsUnlocked.has(ach.id);
    const div = document.createElement('div');
    div.className = `achievement-item ${unlocked ? 'unlocked' : 'locked-ach'}`;
    div.innerHTML = `
      <span class="ach-icon">${ach.icon}</span>
      <div>
        <div class="ach-name">${ach.name}</div>
        <div class="ach-desc">${ach.desc}</div>
      </div>
    `;
    container.appendChild(div);
  });
}

// ---- DAILY REWARD ----
document.getElementById('dailyRewardBtn').addEventListener('click', () => {
  if (state.dailyClaimed) return;
  const data = CLASS_DATA[state.currentClass];
  const bonus = data.startWealth * 0.1;
  state.netWorth += bonus;
  state.totalEarned += bonus;
  state.dailyClaimed = true;
  document.getElementById('dailyRewardBtn').disabled = true;
  document.getElementById('dailyRewardBtn').textContent = '✅ Claimed!';
  animateWealth();
  updateHUD();
  showToast(`🎁 Daily Bonus: +${formatMoney(bonus)}!`, 'gold');
  gainXP(50);
  checkAchievements();
});

// ---- PREMIUM ----
document.getElementById('premiumBtn').addEventListener('click', () => {
  showToast('💎 Premium: 3× Income boost activated! (Demo)', 'gold');
  state.income = Math.max(state.income, 1) * 3;
  document.getElementById('hudIncome').textContent = formatMoney(state.income) + '/s';
  gainXP(200);
});

// ---- INITIAL RENDER ----
renderAchievements();
