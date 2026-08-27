/**
 * ====================================================
 * SURPRISE WEBSITE FOR TRISHU - SCRIPT
 * ====================================================
 * Pure Vanilla JavaScript. Mobile-First, Highly Performant.
 * 
 * Contents:
 * 1. CONFIGURATION BLOCK (Customize text, paragraphs, and names)
 * 2. CANVAS ENGINE (Lightweight heart/star particle systems)
 * 3. AUDIO MANAGEMENT (Play/pause, fallback handlers)
 * 4. EVENT ROUTER & SCROLL LOGIC (Hero unlock, floating elements)
 * 5. INTERSECTION OBSERVERS (Scroll-reveal triggers)
 * 6. HEART TAP SURPRISE (5-tap interactive romantic reveals)
 * 7. LOVE PROMISES GAME (Tap-to-reveal card promises game)
 * 8. ENVELOPE LOVE LETTER (Final reveal interactive letter)
 */

/* ====================================================
   1. CONFIGURATION
   ==================================================== */
const CONFIG = {
  girlfriendName: "Trishu",
  
  // Audio configuration
  audioPath: "assets/love-song.mp3",
  
  // Interactive Tap Messages in Gujarati
  tapMessages: [
    "તું મારી જિંદગીનો સૌથી સુંદર હિસ્સો છે... 🌸",
    "તારું સ્મિત મારો આખો દિવસ સુધારી દે છે... 😊",
    "તારી ક્યુટ વાતો અને એ તોફાની નખરાં... 🥰",
    "તારા જેવું સાફ દિલ મેં ક્યાંય નથી જોયું... ❤️",
    "અને એટલે જ, હું તને બહુ જ પ્રેમ કરું છું! 💖"
  ],
  
  // Interactive 3 Promises Game in Gujarati
  promises: {
    frontTitles: ["વાયદો ૧", "વાયદો ૨", "વાયદો ૩"],
    backTitles: ["સાથ 🤝", "ખુશી 😊", "પ્રેમ 🌹"],
    descriptions: [
      "હું હંમેશા દરેક પરિસ્થિતિમાં તારી સાથે રહીશ, ગમે તે થાય ક્યારેય તારો હાથ નહીં છોડું.",
      "તારા ચહેરા પર હંમેશા સ્મિત રાખીશ. તારી આંખોમાં ક્યારેય આંસુ નહીં આવવા દઉં.",
      "તને રોજ પહેલા કરતાં પણ વધુ પ્રેમ કરીશ અને તારી નાના બાળકની જેમ કાળજી લઈશ."
    ]
  },
  
  // Love letter text
  loveLetter: {
    title: "પ્રિય ત્રિશુ ❤️",
    paragraphs: [
      "પ્રિય ત્રિશુ,",
      "ક્યારેક શબ્દો ઓછા પડે છે એ સમજાવવા માટે કે તું મારા માટે કેટલી ખાસ છે.",
      "પણ હું તારા માટે ઇન્ટરનેટનો આ એક નાનકડો ખૂણો બનાવવા માંગતો હતો, જે ફક્ત તારો જ હોય.",
      "તારું સ્મિત, આપણી વાતો, અને આપણી દરેક મીઠી યાદો મારા હૃદયમાં હંમેશા માટે સચવાયેલી છે. તું મારી જિંદગીની એ રોશની છે જે મારા અંધકારને દૂર કરે છે.",
      "તું માત્ર મારો પ્રેમ નથી...",
      "તું એ વ્યક્તિ છે જે મારી આ આખી દુનિયાને ખૂબ જ સુંદર અને અર્થપૂર્ણ બનાવે છે. થેન્ક યુ મારા જીવનમાં આવવા માટે અને મને આટલો પ્રેમ આપવા માટે.",
      "કાયમ માટે તારો જ,"
    ]
  }
};

/* ====================================================
   2. CANVAS PARTICLE ENGINE
   ==================================================== */
class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animationId = null;
    this.state = 'ambient'; // ambient, celebration
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    this.init();
    window.addEventListener('resize', () => this.resize());
  }
  
  init() {
    this.resize();
    if (!this.reducedMotion) {
      this.loop();
    }
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  spawnParticle(x, y, type = 'heart', config = {}) {
    if (this.reducedMotion) return;
    
    const isMobile = window.innerWidth < 480;
    if (this.particles.length > (isMobile ? 80 : 180) && !config.force) {
      this.particles.shift();
    }
    
    const colors = ['#ff6b9d', '#e03a70', '#ff4757', '#ffccd9', '#ffffff'];
    const p = {
      x: x || Math.random() * this.canvas.width,
      y: y || this.canvas.height + 20,
      size: config.size || Math.random() * (type === 'heart' ? 12 : 3) + 4,
      color: config.color || colors[Math.floor(Math.random() * colors.length)],
      vx: config.vx || (Math.random() - 0.5) * (config.speedMultiplier || 1),
      vy: config.vy || -(Math.random() * 1.5 + 0.5) * (config.speedMultiplier || 1),
      alpha: 1,
      fadeRate: config.fadeRate || Math.random() * 0.005 + 0.002,
      type: type, // 'heart', 'star'
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05
    };
    
    this.particles.push(p);
  }
  
  drawHeart(ctx, x, y, size, color, alpha, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    
    ctx.beginPath();
    const d = size;
    ctx.moveTo(0, d / 4);
    ctx.quadraticCurveTo(0, 0, d / 2, 0);
    ctx.quadraticCurveTo(d, 0, d, d / 4);
    ctx.quadraticCurveTo(d, d / 2, d / 2, d * 0.75);
    ctx.quadraticCurveTo(0, d / 2, 0, d / 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  
  drawStar(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  
  triggerBurst(x, y, count = 20) {
    if (this.reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1.5;
      const size = Math.random() * 10 + 6;
      this.spawnParticle(x, y, 'heart', {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: size,
        speedMultiplier: 2,
        fadeRate: Math.random() * 0.015 + 0.01,
        force: true
      });
    }
  }
  
  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    const rate = window.innerWidth < 480 ? 0.02 : 0.05;
    if (Math.random() < rate) {
      this.spawnParticle(null, null, Math.random() > 0.3 ? 'heart' : 'star');
    }
    
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.alpha -= p.fadeRate;
      
      if (p.alpha <= 0 || p.x < -20 || p.x > this.canvas.width + 20 || p.y < -20) {
        this.particles.splice(i, 1);
        continue;
      }
      
      if (p.type === 'heart') {
        this.drawHeart(this.ctx, p.x, p.y, p.size, p.color, p.alpha, p.rotation);
      } else {
        this.drawStar(this.ctx, p.x, p.y, p.size, p.color, p.alpha);
      }
    }
    
    this.animationId = requestAnimationFrame(() => this.loop());
  }
}

let particleEngineInstance;

/* ====================================================
   3. AUDIO MANAGEMENT
   ==================================================== */
class AudioManager {
  constructor() {
    this.container = document.getElementById('audio-container');
    this.audio = document.getElementById('love-song');
    this.btn = document.getElementById('music-toggle');
    this.isPlaying = false;
    
    this.init();
  }
  
  init() {
    this.btn.addEventListener('click', () => this.toggle());
    
    this.audio.addEventListener('error', (e) => {
      console.warn("Audio file is missing or failed to load. The site will work without sound.");
      this.container.classList.add('hidden');
    });
  }
  
  showWidget() {
    this.container.classList.remove('hidden');
  }
  
  play() {
    this.audio.play()
      .then(() => {
        this.isPlaying = true;
        this.btn.classList.add('playing');
        document.querySelectorAll('.music-wave-bar').forEach((bar, idx) => {
          bar.style.display = 'inline-block';
          bar.style.animation = `musicWave 0.8s ease-in-out infinite alternate`;
          bar.style.animationDelay = `${idx * 0.15}s`;
        });
      })
      .catch((err) => {
        console.log("Auto-play blocked by browser. Awaiting user interaction.");
        this.isPlaying = false;
        this.btn.classList.remove('playing');
      });
  }
  
  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.btn.classList.remove('playing');
    document.querySelectorAll('.music-wave-bar').forEach(bar => {
      bar.style.display = 'none';
    });
  }
  
  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
}

let audioManagerInstance;

/* ====================================================
   4. EVENT ROUTER & SCROLL LOGIC
   ==================================================== */
function initExperienceRouter() {
  const body = document.body;
  const heroScreen = document.getElementById('hero-screen');
  const mainExperience = document.getElementById('main-experience');
  const openHeartBtn = document.getElementById('open-heart-btn');
  const backToTop = document.getElementById('back-to-top');
  
  body.classList.add('scroll-locked');
  
  openHeartBtn.addEventListener('click', (e) => {
    const rect = openHeartBtn.getBoundingClientRect();
    const burstX = rect.left + rect.width / 2;
    const burstY = rect.top + rect.height / 2;
    particleEngineInstance.triggerBurst(burstX, burstY, 35);
    
    heroScreen.classList.add('hero-exit-active');
    
    setTimeout(() => {
      heroScreen.style.display = 'none';
      body.classList.remove('scroll-locked');
      mainExperience.classList.remove('experience-hidden');
      
      audioManagerInstance.showWidget();
      audioManagerInstance.play();
      
      window.scrollTo({
        top: 10,
        behavior: 'smooth'
      });
    }, 1200);
  });
  
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
}

/* ====================================================
   5. INTERSECTION OBSERVERS
   ==================================================== */
function initIntersectionObservers() {
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        if (entry.target.classList.contains('letter-container')) {
          const rect = entry.target.getBoundingClientRect();
          particleEngineInstance.triggerBurst(
            window.innerWidth / 2,
            window.scrollY + rect.top + 50,
            12
          );
        }
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });
  
  revealItems.forEach(item => {
    revealObserver.observe(item);
  });
}

/* ====================================================
   6. HEART TAP SURPRISE
   ==================================================== */
class HeartTapSurprise {
  constructor() {
    this.btn = document.getElementById('tap-heart-btn');
    this.msgDisplay = document.getElementById('tap-message-display');
    this.counterHearts = document.querySelectorAll('.counter-heart');
    this.promisesSec = document.getElementById('promises-screen');
    this.subtitle = document.getElementById('tap-subtitle');
    
    this.tapCount = 0;
    this.isCompleted = false;
    
    this.init();
  }
  
  init() {
    if (this.btn) {
      this.btn.addEventListener('click', (e) => this.handleTap(e));
    }
  }
  
  handleTap(e) {
    if (this.isCompleted) return;
    
    const rect = this.btn.getBoundingClientRect();
    const clickX = e.clientX || (rect.left + rect.width / 2);
    const clickY = e.clientY || (rect.top + rect.height / 2);
    particleEngineInstance.triggerBurst(clickX, clickY, 15);
    
    if (this.counterHearts[this.tapCount]) {
      this.counterHearts[this.tapCount].innerHTML = "❤️";
      this.counterHearts[this.tapCount].classList.add('filled');
    }
    
    this.msgDisplay.classList.remove('tap-msg-visible');
    this.msgDisplay.classList.add('tap-msg-hidden');
    
    const currentMsgIndex = this.tapCount;
    
    setTimeout(() => {
      this.msgDisplay.innerText = CONFIG.tapMessages[currentMsgIndex];
      this.msgDisplay.classList.remove('tap-msg-hidden');
      this.msgDisplay.classList.add('tap-msg-visible');
      
      this.tapCount++;
      
      if (this.tapCount === 5) {
        this.isCompleted = true;
        this.handleComplete();
      }
    }, 200);
  }
  
  handleComplete() {
    const heartSvg = this.btn.querySelector('svg');
    if (heartSvg) {
      heartSvg.style.animation = 'none';
      heartSvg.style.transition = 'all 1.0s cubic-bezier(0.25, 1, 0.5, 1)';
      heartSvg.style.fill = 'var(--color-gold)';
      heartSvg.style.filter = 'drop-shadow(0 0 35px rgba(255, 215, 0, 0.95))';
      heartSvg.style.transform = 'scale(1.25)';
    }
    
    setTimeout(() => {
      particleEngineInstance.triggerBurst(window.innerWidth / 2, window.innerHeight / 2, 50);
      
      if (this.subtitle) {
        this.subtitle.innerHTML = "ખુબ જ સરસ! હવે નીચે જઈને વાયદાઓ જુઓ... 🤝";
        this.subtitle.style.color = 'var(--color-gold)';
        this.subtitle.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.3)';
      }
      
      setTimeout(() => {
        if (this.promisesSec) {
          this.promisesSec.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }, 1500);
    }, 800);
  }
}

/* ====================================================
   7. LOVE PROMISES GAME
   ==================================================== */
class LovePromisesGame {
  constructor() {
    this.cards = document.querySelectorAll('.promise-card-wrapper');
    this.letterSec = document.getElementById('love-letter-section');
    this.subtitle = document.getElementById('promises-subtitle');
    
    this.flippedCards = new Set();
    this.init();
  }
  
  init() {
    this.cards.forEach(card => {
      card.addEventListener('click', () => this.flip(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.flip(card);
      });
    });
  }
  
  flip(card) {
    const cardId = card.getAttribute('data-card');
    if (this.flippedCards.has(cardId)) return;
    
    card.classList.add('flipped');
    this.flippedCards.add(cardId);
    
    // Spark particles at card flip
    const rect = card.getBoundingClientRect();
    particleEngineInstance.triggerBurst(
      rect.left + rect.width / 2,
      window.scrollY + rect.top + rect.height / 2,
      15
    );
    
    if (this.flippedCards.size === 3) {
      this.handleComplete();
    }
  }
  
  handleComplete() {
    setTimeout(() => {
      particleEngineInstance.triggerBurst(window.innerWidth / 2, window.innerHeight / 2, 50);
      
      if (this.subtitle) {
        this.subtitle.innerHTML = "બધા જ વાયદાઓ ખૂલી ગયા છે! હવે તારો સરપ્રાઈઝ પત્ર વાંચો... 💌";
        this.subtitle.style.color = 'var(--color-gold)';
        this.subtitle.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.3)';
      }
      
      setTimeout(() => {
        if (this.letterSec) {
          this.letterSec.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }, 2000);
    }, 1000);
  }
}

/* ====================================================
   8. ENVELOPE LOVE LETTER FUNCTIONS
   ==================================================== */
class LoveEnvelope {
  constructor() {
    this.envelopeWrapper = document.getElementById('love-envelope');
    this.isEnvelopeOpened = false;
    this.init();
  }
  
  init() {
    if (this.envelopeWrapper) {
      this.envelopeWrapper.addEventListener('click', () => this.toggleEnvelope());
    }
  }
  
  toggleEnvelope() {
    if (this.isEnvelopeOpened) {
      this.envelopeWrapper.classList.remove('open');
      this.isEnvelopeOpened = false;
    } else {
      this.envelopeWrapper.classList.add('open');
      this.isEnvelopeOpened = true;
      
      const rect = this.envelopeWrapper.getBoundingClientRect();
      particleEngineInstance.triggerBurst(
        rect.left + rect.width / 2,
        window.scrollY + rect.top - 20,
        20
      );
    }
  }
}

/* ====================================================
   DOM CONTENT GENERATOR (BUILD FROM CONFIG)
   ==================================================== */
function populateSurpriseContent() {
  document.title = `For My ${CONFIG.girlfriendName} ❤️`;
  
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.innerHTML = `Hey ${CONFIG.girlfriendName}... ❤️`;
  
  // Promises mapping
  for (let i = 0; i < 3; i++) {
    const fTitle = document.getElementById(`promise-front-title-${i+1}`);
    const bTitle = document.getElementById(`promise-back-title-${i+1}`);
    const desc = document.getElementById(`promise-desc-${i+1}`);
    
    if (fTitle) fTitle.innerText = CONFIG.promises.frontTitles[i];
    if (bTitle) bTitle.innerText = CONFIG.promises.backTitles[i];
    if (desc) desc.innerText = CONFIG.promises.descriptions[i];
  }
  
  // Final Envelope letter mapping
  const letterTitleEl = document.getElementById('letter-title');
  const letterBodyEl = document.getElementById('letter-body-text');
  
  if (letterTitleEl) letterTitleEl.innerText = CONFIG.loveLetter.title;
  
  if (letterBodyEl) {
    let letterHTML = '';
    const paragraphs = CONFIG.loveLetter.paragraphs;
    
    paragraphs.forEach((p, idx) => {
      if (idx === paragraphs.length - 1) {
        letterHTML += `<p class="letter-signature">${p}<br><span class="signature-heart">❤️</span></p>`;
      } else {
        letterHTML += `<p>${p}</p>`;
      }
    });
    
    letterBodyEl.innerHTML = letterHTML;
  }
}

/* ====================================================
   INITIALIZATION TRIGGER
   ==================================================== */
document.addEventListener('DOMContentLoaded', () => {
  populateSurpriseContent();
  particleEngineInstance = new ParticleEngine('ambient-canvas');
  audioManagerInstance = new AudioManager();
  initExperienceRouter();
  initIntersectionObservers();
  new HeartTapSurprise();
  new LovePromisesGame();
  new LoveEnvelope();
});
