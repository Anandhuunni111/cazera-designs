// Cazera Designs chat assistant: scripted answers that run in the page, no outside service
{
const $ = id => document.getElementById(id);
const MAIL = '<a href="contact.html">the contact page</a>';
const quick = ['Play a game', 'Services', 'Pricing', 'How long?', 'SEO results', 'Get a quote'];
const kb = [
  { k: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening'], a: 'Hello! Ask me about our services, pricing or timelines, or tap "Get a quote" and I will take your details.' },
  { k: ['service', 'offer', 'what do you do', 'provide'], a: 'We do four things:\n• Website design\n• Website development and e-commerce\n• SEO and local SEO\n• Digital marketing: Google Ads, Meta Ads, social media\nSee <a href="services.html">all services</a>.' },
  { k: ['price', 'pricing', 'cost', 'charge', 'fee', 'budget', 'rate', 'package', 'plan', 'how much'], a: 'Websites are fixed-price projects and SEO and marketing are monthly plans. Starting prices are on the <a href="services.html#pricing">pricing section</a>, and every project gets a written quote first.' },
  { k: ['how long', 'time', 'timeline', 'duration', 'days', 'weeks', 'deadline', 'fast'], a: 'Most business websites go live in 3 to 5 weeks from the first call. Online stores and custom builds take a little longer.' },
  { k: ['seo', 'rank', 'google search', 'first page', 'keyword'], a: 'Technical SEO fixes can help within weeks. Competitive rankings take several months of steady work, and you get a plain report every month.' },
  { k: ['ads', 'marketing', 'facebook', 'instagram', 'meta', 'social', 'campaign', 'ppc', 'leads'], a: 'We run Google Ads and Meta Ads, manage social media and set up tracking so you see which campaign brings each lead. Ad spend is paid to Google or Meta directly.' },
  { k: ['website', 'site', 'wordpress', 'shopify', 'ecommerce', 'e-commerce', 'store', 'redesign', 'landing'], a: 'We build on WordPress, Shopify, WooCommerce or custom code, mobile first and fast, and you can edit it yourself after launch.' },
  { k: ['own', 'ownership', 'domain', 'hosting', 'access'], a: 'You own everything: the domain, hosting, website files and your Google and ad accounts are set up in your name.' },
  { k: ['where', 'location', 'city', 'remote', 'outside', 'meet', 'office'], a: 'We work with clients over video call, phone and WhatsApp, and meet in person where it suits the project.' },
  { k: ['contact', 'person', 'human', 'call', 'phone', 'whatsapp', 'email', 'talk', 'agent'], a: 'You can reach the team through ' + MAIL + ', or tap "Get a quote" and I will take your details.' },
  { k: ['about', 'who', 'team', 'company'], a: 'Read about the studio on the <a href="about.html">about page</a>.' },
  { k: ['thank', 'thanks', 'ok', 'great', 'cool'], a: 'You are welcome. Anything else I can help with?' }
];
// the same answers power the hero chat with the robot
window.cazeraAnswer = raw => {
  const s = ' ' + raw.toLowerCase().replace(/[^a-z0-9 -]/g, ' ') + ' ';
  let best = null, score = 0;
  for (const e of kb) { const n = e.k.filter(k => s.includes(' ' + k)).length; if (n > score) { score = n; best = e; } }
  return best;
};
const cb = $('cb'), cbBtn = $('cbBtn'), log = $('cbLog'), input = $('cbI');
if (cb && cbBtn) {
  let lead = null;
  const esc = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const add = (html, who) => { const d = document.createElement('div'); d.className = 'm ' + who; if (who === 'me') d.textContent = html; else d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; };
  const say = html => setTimeout(() => add(html, 'bot'), 300);
  const startLead = () => { lead = { step: 0 }; say('Happy to. What is your name?'); };
  const doLead = t => {
    if (lead.step === 0) { lead.name = t; lead.step = 1; say('Thanks, ' + esc(t) + '. What email should we reply to?'); return; }
    if (lead.step === 1) { if (!/^\S+@\S+\.\S+$/.test(t)) { say('That email does not look right. Could you check it?'); return; } lead.email = t; lead.step = 2; say('What do you need? A new website, SEO, ads, or a mix, plus a line about your business.'); return; }
    try { sessionStorage.setItem('cazera-lead', JSON.stringify({ name: lead.name, email: lead.email, msg: t })); } catch (_) {}
    const onContact = !!document.getElementById('f-name');
    if (onContact) fill();
    say(onContact ? 'Done. I have put your details in the form on this page: check them and press "Request a quote".' : 'Done. <a href="contact.html#quote">Open the quote form</a>: your details are already filled in.');
    lead = null;
  };
  const reply = raw => {
    const t = raw.trim(); if (!t) return; add(t, 'me');
    if (lead) { doLead(t); return; }
    const s = t.toLowerCase();
    if (/quote|enquir|inquir|interested|book|consult/.test(s)) { startLead(); return; }
    const w = ' ' + s.replace(/[^a-z0-9 -]/g, ' ') + ' ';
    let best = null, score = 0;
    for (const e of kb) { const n = e.k.filter(k => w.includes(' ' + k)).length; if (n > score) { score = n; best = e; } }
    say(best ? best.a : 'I am not sure about that one, but the team can answer it: use ' + MAIL + ' or tap "Get a quote".');
  };
  const toggle = open => { cb.classList.toggle('on', open); cbBtn.setAttribute('aria-expanded', open); if (open) { if (!log.children.length) add('Hi! I am the Cazera assistant. Ask me about websites, SEO, marketing, pricing or timelines.', 'bot'); input.focus(); } };
  $('cbQ').innerHTML = quick.map(q => `<button type="button">${q}</button>`).join('');
  $('cbQ').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.textContent === 'Get a quote') { add('Get a quote', 'me'); startLead(); } else if (b.textContent === 'Play a game') { toggle(false); Game.start(); } else reply(b.textContent); });
  $('cbF').addEventListener('submit', e => { e.preventDefault(); reply(input.value); input.value = ''; });
  cbBtn.addEventListener('click', () => toggle(!cb.classList.contains('on')));
  $('cbX').addEventListener('click', () => { toggle(false); cbBtn.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cb.classList.contains('on')) toggle(false); });
}
// a lead taken by the assistant on another page fills the quote form here
function fill() {
  let d = null; try { d = JSON.parse(sessionStorage.getItem('cazera-lead') || 'null'); } catch (_) {}
  if (!d || !$('f-name')) return;
  $('f-name').value = d.name || ''; $('f-email').value = d.email || ''; $('f-msg').value = d.msg || '';
}
fill();
}

// the hero robot: head turns and eyes look toward the pointer (or a touch); blinks; looks around when left alone; a click or tap makes it wave
{
const bot = document.getElementById('bot');
if (bot) {
  const head = document.getElementById('botHead'), eyes = document.getElementById('botEyes');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = 0, ty = 0, x = 0, y = 0, last = 0, raf = 0;
  const aim = (cx, cy) => {
    const r = bot.getBoundingClientRect();
    const ox = r.left + r.width / 2, oy = r.top + r.height * 0.32;
    tx = Math.max(-1, Math.min(1, (cx - ox) / (innerWidth * 0.45)));
    ty = Math.max(-1, Math.min(1, (cy - oy) / (innerHeight * 0.5)));
    last = performance.now();
    if (!raf) raf = requestAnimationFrame(step);
  };
  const step = () => {
    x += (tx - x) * 0.14; y += (ty - y) * 0.14;
    head.style.transform = `translate(${x * 14}px, ${y * 8}px) rotate(${x * 9}deg)`;
    eyes.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
  };
  if (!still) {
    addEventListener('pointermove', e => aim(e.clientX, e.clientY), { passive: true });
    addEventListener('touchstart', e => { const t = e.touches[0]; if (t) aim(t.clientX, t.clientY); }, { passive: true });
    // look around when nobody moves the pointer for a while
    setInterval(() => {
      if (performance.now() - last < 2500 || document.hidden) return;
      tx = Math.random() * 1.6 - 0.8; ty = Math.random() * 0.8 - 0.4;
      if (!raf) raf = requestAnimationFrame(step);
    }, 2200);
    // blink every few seconds, sometimes twice
    const blink = () => {
      bot.classList.add('is-blink');
      setTimeout(() => bot.classList.remove('is-blink'), 130);
      if (Math.random() < 0.25) setTimeout(() => { bot.classList.add('is-blink'); setTimeout(() => bot.classList.remove('is-blink'), 130); }, 260);
      setTimeout(blink, 2600 + Math.random() * 3200);
    };
    setTimeout(blink, 1800);
  }
  // a click or tap: happy eyes and a wave
  bot.addEventListener('click', () => {
    bot.classList.add('is-happy');
    clearTimeout(bot._t); bot._t = setTimeout(() => bot.classList.remove('is-happy'), 1400);
  });
}
}



// the robot's moods: idle, happy, surprised, love, sleepy, sad. Each blends in; a timed mood falls back to idle.
const Mood = (() => {
  const t = new WeakMap();
  return {
    get: el => el.getAttribute('data-mood') || 'idle',
    set(el, m, ms) {
      if (!el) return; el.setAttribute('data-mood', m); clearTimeout(t.get(el));
      if (ms) t.set(el, setTimeout(() => el.setAttribute('data-mood', 'idle'), ms));
    }
  };
})();

// the robot's voice: ElevenLabs clips (voice "Emma"), with the browser voice as a fallback
const VOICE = {
  hello: 'https://cdn.creativeclaw.co/u/313fe69c/audio/fd1319de-4f3d-4956-b028-e14a8c93fb15.mp3',
  play:  'https://cdn.creativeclaw.co/u/313fe69c/audio/dac012ce-d708-44da-a301-f932feebfced.mp3',
  win:   'https://cdn.creativeclaw.co/u/313fe69c/audio/a69e040d-b294-4449-ab87-00058c391373.mp3'
};
const FALLBACK = { hello: "Hi there! I'm the Cazera robot. Need a website? Tap get a free quote.", play: "Let's play! Help me catch the red sparks.", win: "Wow, you're fast! Thanks for playing." };
const Voice = (() => {
  let cur = null;
  const tts = text => { try { const u = new SpeechSynthesisUtterance(text); const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); u.voice = vs.find(v => /female|samantha|zira|victoria|karen|aria|jenny|sonia|neerja|google uk english female/i.test(v.name)) || vs[0] || null; u.pitch = 1.25; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {} };
  return { play(key) {
    try { if (cur) { cur.pause(); cur.currentTime = 0; } } catch (_) {}
    const a = new Audio(VOICE[key]); cur = a; a.volume = 0.9;
    const talking = on => document.querySelectorAll('.robo').forEach(r => r.classList.toggle('is-talking', on));
    a.addEventListener('playing', () => talking(true));
    a.addEventListener('ended', () => talking(false)); a.addEventListener('pause', () => talking(false));
    a.play().catch(() => { talking(true); setTimeout(() => talking(false), 2600); tts(FALLBACK[key]); });
  } };
})();

// a small blip for the game, made in the browser
const Blip = (() => { let ctx = null; return (f = 880) => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, ctx.currentTime); o.frequency.exponentialRampToValueAtTime(f * 1.6, ctx.currentTime + 0.09); g.gain.setValueAtTime(0.12, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16); o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.17); } catch (_) {} }; })();

// the hero robot: a tap or click makes it jump and say hello
{
const bot = document.getElementById('bot');
if (bot) {
  const box = bot.parentElement;
  const say = document.createElement('div'); say.className = 'bot-say'; say.setAttribute('aria-hidden', 'true'); box.appendChild(say);
  let t = 0;
  bot.addEventListener('click', () => {
    say.textContent = 'Hi there! 👋 I’m the Cazera robot';
    Mood.set(bot, 'happy', 3200);
    box.classList.add('is-say'); bot.classList.remove('is-jump'); void bot.offsetWidth; bot.classList.add('is-jump');
    clearTimeout(t); t = setTimeout(() => box.classList.remove('is-say'), 3200);
    Voice.play('hello');
  });
  bot.addEventListener('animationend', e => { if (e.animationName === 'jump') bot.classList.remove('is-jump'); });
}
}

// background elements: a quiet layer of floating marks behind the page that drift and lean away from the pointer
{
const marks = [
  '<circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="3"/>',
  '<path d="M20 6v28M6 20h28" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M14 10 4 20l10 10M26 10l10 10-10 10M23 6l-6 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  '<rect x="6" y="6" width="28" height="28" rx="8" fill="none" stroke="currentColor" stroke-width="3"/>',
  '<circle cx="20" cy="20" r="7" fill="currentColor"/>',
  '<path d="M6 30 16 18l7 7 11-15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  '<circle cx="17" cy="17" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="m25 25 9 9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M20 4l4.5 10.5L36 16l-8.5 7.5L30 35l-10-6-10 6 2.5-11.5L4 16l11.5-1.5z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>'
];
const layer = document.createElement('div'); layer.className = 'bgfx'; layer.setAttribute('aria-hidden', 'true');
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const items = [];
for (let i = 0; i < 18; i++) {
  const el = document.createElement('i');
  const s = 18 + Math.round(rnd() * 30), red = rnd() < 0.35;
  el.style.cssText = `left:${(rnd() * 96).toFixed(1)}%;top:${(rnd() * 96).toFixed(1)}%;width:${s}px;height:${s}px;--d:${(9 + rnd() * 10).toFixed(1)}s;--delay:${(-rnd() * 12).toFixed(1)}s;--r:${Math.round(rnd() * 360)}deg`;
  el.className = red ? 'is-red' : '';
  el.innerHTML = `<svg viewBox="0 0 40 40">${marks[i % marks.length]}</svg>`;
  layer.appendChild(el); items.push({ el, k: 6 + rnd() * 18 });
}
document.body.prepend(layer);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let px = 0, py = 0, f = 0;
  addEventListener('pointermove', e => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; if (!f) f = requestAnimationFrame(() => { f = 0; for (const it of items) it.el.style.translate = `${(-px * it.k).toFixed(1)}px ${(-py * it.k).toFixed(1)}px`; }); }, { passive: true });
}
}

// the walking robot: the same robot, small, walking anywhere on the screen after the pointer (or a tap).
// On the home page it waits until the big hero robot is out of view. A tap makes it jump and say hello.
const Robo = (() => {
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const b = document.createElement('div');
b.className = 'buddy';
b.setAttribute('aria-hidden', 'true');
b.innerHTML = `<div class="buddy__say"></div><div class="buddy__in"><svg class="robo" data-mood="idle" viewBox="0 0 600 720">
  <defs>
    <linearGradient id="mShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e9e9ec"/><stop offset="1" stop-color="#b9bbc2"/></linearGradient>
    <linearGradient id="mShell2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f7f9"/><stop offset="1" stop-color="#c4c6cc"/></linearGradient>
    <radialGradient id="mEye" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#ffe9ea"/><stop offset="1" stop-color="#ff9aa0"/></radialGradient>
  </defs>
  <g class="buddy__flip">
    <g><rect class="bot__leg bot__leg--a" x="252" y="598" width="30" height="70" rx="15" fill="url(#mShell)"/><rect class="bot__leg bot__leg--b" x="318" y="598" width="30" height="70" rx="15" fill="url(#mShell)"/></g>
    <path d="M190 470c0-50 40-86 110-86s110 36 110 86v70c0 52-48 86-110 86s-110-34-110-86z" fill="url(#mShell2)"/>
    <path d="M214 480c0-36 34-62 86-62s86 26 86 62v40c0 40-38 66-86 66s-86-26-86-66z" fill="#0d0d0f"/>
    <circle cx="300" cy="500" r="16" fill="#ff4a50"/>
    <path d="M196 470c-34 8-56 40-52 78 2 16 22 18 28 4 6-20 16-38 34-48z" fill="url(#mShell)"/>
    <path d="M404 470c34 8 56 40 52 78-2 16-22 18-28 4-6-20-16-38-34-48z" fill="url(#mShell)"/>
    <rect x="276" y="352" width="48" height="44" rx="12" fill="#2a2a2f"/>
    <line x1="300" y1="92" x2="300" y2="44" stroke="#c4c6cc" stroke-width="10" stroke-linecap="round"/>
    <circle cx="300" cy="36" r="20" fill="#d7141a"/>
    <rect x="112" y="186" width="44" height="96" rx="22" fill="#b9bbc2"/><rect x="444" y="186" width="44" height="96" rx="22" fill="#b9bbc2"/>
    <rect x="128" y="86" width="344" height="282" rx="120" fill="url(#mShell)"/>
    <rect x="160" y="128" width="280" height="200" rx="92" fill="#0b0b0d"/>
<g class="buddy__eyes">
  <rect class="bot__eye r-eye r-eye--l" x="208" y="190" width="56" height="74" rx="26" fill="url(#mEye)"/>
  <rect class="bot__eye r-eye r-eye--r" x="336" y="190" width="56" height="74" rx="26" fill="url(#mEye)"/>
  <circle class="r-shine" cx="226" cy="208" r="8" fill="#fff"/><circle class="r-shine" cx="354" cy="208" r="8" fill="#fff"/>
  <path class="bot__happy r-happy" d="M210 236q26-34 52 0M338 236q26-34 52 0" stroke="#fff" stroke-width="13" stroke-linecap="round" fill="none"/>
  <path class="r-love" d="M236 250c-18-12-30-22-30-36 0-9 7-16 16-16 6 0 11 3 14 8 3-5 8-8 14-8 9 0 16 7 16 16 0 14-12 24-30 36zM364 250c-18-12-30-22-30-36 0-9 7-16 16-16 6 0 11 3 14 8 3-5 8-8 14-8 9 0 16 7 16 16 0 14-12 24-30 36z" fill="#ff3b41"/>
</g>
<g class="r-brows"><rect class="r-brow r-brow--l" x="210" y="160" width="52" height="10" rx="5" fill="#fff"/><rect class="r-brow r-brow--r" x="338" y="160" width="52" height="10" rx="5" fill="#fff"/></g>
<ellipse class="r-cheek" cx="200" cy="286" rx="18" ry="9" fill="#d7141a"/><ellipse class="r-cheek" cx="400" cy="286" rx="18" ry="9" fill="#d7141a"/>
<g class="r-mouth">
  <path class="r-m r-m--smile" d="M280 290q20 16 40 0" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path class="r-m r-m--grin" d="M274 286h52q0 26-26 26t-26-26z" fill="#fff"/>
  <ellipse class="r-m r-m--o" cx="300" cy="298" rx="11" ry="13" fill="#fff"/>
  <path class="r-m r-m--flat" d="M286 296h28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
  <ellipse class="r-m r-m--talk" cx="300" cy="296" rx="16" ry="10" fill="#fff"/>
</g>
<g class="r-zzz" fill="#fff" font-family="Figtree,Arial,sans-serif" font-weight="700"><text x="420" y="120" font-size="34">z</text><text x="448" y="88" font-size="26">z</text><text x="470" y="62" font-size="20">z</text></g>
  </g>
</svg></div>`;
document.body.appendChild(b);
const say = b.querySelector('.buddy__say'), eyes = b.querySelector('.buddy__eyes');
say.addEventListener('click', () => { if (b.classList.contains('is-invite')) { b.classList.remove('is-say', 'is-invite'); Game.start(); } });
const size = () => ({ w: b.offsetWidth, h: b.offsetHeight });
let x = 20, y = innerHeight - 120, tx = x, ty = y, px = innerWidth / 2, py = innerHeight / 2, sayT = 0, greeted = false, game = false, visible = false;
const clampX = v => Math.max(6, Math.min(innerWidth - size().w - 6, v));
const clampY = v => Math.max(64, Math.min(innerHeight - size().h - 6, v));
const talk = (text, ms = 2400) => { say.textContent = text; b.classList.add('is-say'); clearTimeout(sayT); sayT = setTimeout(() => b.classList.remove('is-say'), ms); };
const jump = () => { b.classList.remove('is-jump'); void b.offsetWidth; b.classList.add('is-jump'); };
b.addEventListener('animationend', e => { if (e.animationName === 'jump') b.classList.remove('is-jump'); });
const show = on => { visible = on || game; b.classList.toggle('is-on', visible); if (visible && !greeted) { greeted = true; setTimeout(() => { jump(); talk('Hello! 👋 Tap me'); }, 400); } };
const heroBot = document.getElementById('bot');
if (heroBot && 'IntersectionObserver' in window) {
  new IntersectionObserver(es => show(!es[0].isIntersecting), { threshold: 0.15 }).observe(heroBot);
} else show(true);
// aim at the pointer: outside the game it stops a little short so it never sits under the pointer
const aim = (cx, cy) => {
  px = cx; py = cy;
  const { w, h } = size();
  if (game) { tx = clampX(cx - w / 2); ty = clampY(cy - h * 0.55); return; }
  // keep to the side: along the foot of the screen, about 260px to one side of the pointer, never on top of it
  const side = cx > innerWidth / 2 ? -1 : 1;
  const phone = innerWidth < 640;
  tx = Math.max(phone ? 66 : 6, Math.min(innerWidth - w - (phone ? 66 : 400), cx - w / 2 + side * 260));
  ty = clampY(innerHeight - h - (phone ? 76 : 18));
};
addEventListener('pointermove', e => aim(e.clientX, e.clientY), { passive: true });
addEventListener('pointerdown', e => { if (!b.contains(e.target)) aim(e.clientX, e.clientY); }, { passive: true });
addEventListener('resize', () => { tx = clampX(tx); ty = clampY(ty); });
let walking = false, vx = 0, vy = 0, lean = 0, ex = 0, ey = 0;
const svgEl = b.querySelector('svg');
const tick = () => {
  // a soft spring: it speeds up, glides and settles instead of snapping
  const k = game ? 0.09 : 0.028, damp = game ? 0.76 : 0.84;
  vx = (vx + (tx - x) * k) * damp; vy = (vy + (ty - y) * k) * damp;
  if (still) { x = tx; y = ty; vx = vy = 0; } else { x += vx; y += vy; }
  const sp = Math.hypot(vx, vy);
  if (sp > 0.35) { if (Math.abs(vx) > 0.3) b.classList.toggle('is-left', vx < 0); if (!walking) { walking = true; b.classList.add('is-walk'); } }
  else if (walking && sp < 0.15) { walking = false; b.classList.remove('is-walk'); }
  b.style.setProperty('--step', Math.max(0.22, 0.5 - sp * 0.03).toFixed(2) + 's');
  lean += (Math.max(-9, Math.min(9, vx * 1.4)) - lean) * 0.12;
  svgEl.style.transform = `rotate(${lean.toFixed(2)}deg)`;
  b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  b.classList.toggle('is-edge-l', x < 110); b.classList.toggle('is-edge-r', x > innerWidth - 190);
  const r = { x: x + size().w / 2, y: y + size().h * 0.3 };
  const flip = b.classList.contains('is-left') ? -1 : 1;
  ex += ((Math.max(-1, Math.min(1, (px - r.x) / 300)) * 30 * flip) - ex) * 0.15;
  ey += ((Math.max(-1, Math.min(1, (py - r.y) / 300)) * 20) - ey) * 0.15;
  eyes.style.transform = `translate(${ex.toFixed(1)}px, ${ey.toFixed(1)}px)`;
  // close to the pointer and resting: a happy face
  if (!game && Mood.get(svgEl) === 'idle' && Math.hypot(px - r.x, py - r.y) < 140 && sp < 0.3) Mood.set(svgEl, 'happy', 1600);
  if (game) Game.step(x + size().w / 2, y + size().h / 2);
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
if (!still) { const blink = () => { b.classList.add('is-blink'); setTimeout(() => b.classList.remove('is-blink'), 120); setTimeout(blink, 2600 + Math.random() * 3000); }; setTimeout(blink, 1500); }
b.querySelector('svg').addEventListener('click', () => {
  if (game) return;
  jump(); Mood.set(svgEl, 'happy', 2400);
  talk('Hi there! 👋 Need a website?', 3200);
  Voice.play('hello');
});
return {
  talk, jump,
  happy() { Mood.set(svgEl, 'happy', 2200); },
  mood(m, ms) { Mood.set(svgEl, m, ms); },
  invite() {
    if (game || !visible) return false;
    jump(); Mood.set(svgEl, 'happy', 4000);
    say.innerHTML = 'Hi! Play with me? 🎮'; b.classList.add('is-say', 'is-invite'); clearTimeout(sayT);
    sayT = setTimeout(() => b.classList.remove('is-say', 'is-invite'), 6000);
    return true;
  },
  setGame(on) { game = on; b.classList.toggle('is-game', on); show(visible); if (on) { const { w, h } = size(); x = clampX(innerWidth / 2 - w / 2); y = clampY(innerHeight / 2 - h / 2); tx = x; ty = y; } }
};
})();

// the game: "Spark catch". Walk the robot into the red sparks: catch 10 in 30 seconds; a gold star counts 3.
const Game = (() => {
const DUR = 20, GOAL = 10;
let layer = null, sparks = [], score = 0, left = DUR, timer = 0, spawnT = 0, on = false;
const ui = document.createElement('div');
ui.className = 'game'; ui.hidden = true;
ui.innerHTML = `<button type="button" class="game__bigx" aria-label="Close the game">×</button><div class="game__hud" role="status" aria-live="polite"><span class="game__task">Task: catch <b>${GOAL}</b> sparks</span><span class="game__score">0</span><span class="game__time">${DUR}s</span><button type="button" class="game__x" aria-label="Close the game"><span aria-hidden="true">×</span> Close game</button></div>
<div class="game__end" hidden><h2 class="game__title">You caught 0 sparks</h2><p class="game__msg"></p><div class="btn-row"><button type="button" class="btn btn--secondary game__again">Play again</button><a class="btn btn--primary" href="contact.html#quote">Get a free quote</a></div><button type="button" class="game__close">Close game</button></div>`;
document.body.appendChild(ui);
const $q = s => ui.querySelector(s);
const spawn = () => {
  if (!on) return;
  const gold = Math.random() < 0.15;
  const el = document.createElement('i'); el.className = 'spark' + (gold ? ' spark--gold' : '');
  const sx = 40 + Math.random() * (innerWidth - 80), sy = 110 + Math.random() * (innerHeight - 190);
  el.style.left = sx + 'px'; el.style.top = sy + 'px';
  ui.appendChild(el);
  const s = { el, x: sx, y: sy, v: gold ? 3 : 1, born: performance.now() };
  sparks.push(s);
  setTimeout(() => { if (sparks.includes(s)) { sparks = sparks.filter(z => z !== s); el.classList.add('is-gone'); setTimeout(() => el.remove(), 300); } }, gold ? 2200 : 3400);
  spawnT = setTimeout(spawn, 380 + Math.random() * 260);
};
const end = () => {
  on = false; clearInterval(timer); clearTimeout(spawnT);
  sparks.forEach(s => s.el.remove()); sparks = [];
  const won = score >= GOAL;
  $q('.game__title').textContent = `You caught ${score} spark${score === 1 ? '' : 's'}`;
  $q('.game__msg').textContent = won ? 'Task done! You and the robot make a fast team.' : `So close: ${GOAL - score} more next time.`;
  $q('.game__end').hidden = false; $q('.game__again').focus();
  Robo.mood(won ? 'love' : 'sad', 2600); Robo.talk(won ? 'You did it! 🎉' : 'Good try! 🙌', 3000);
  if (won) Voice.play('win');
};
const start = () => {
  score = 0; left = DUR; on = true;
  $q('.game__score').textContent = '0'; $q('.game__time').textContent = DUR + 's'; $q('.game__end').hidden = true;
  ui.hidden = false; document.documentElement.classList.add('is-gaming');
  Robo.setGame(true); Robo.talk('Let’s play! 🎮', 2200); Voice.play('play');
  clearInterval(timer); timer = setInterval(() => { left--; $q('.game__time').textContent = left + 's'; if (left <= 0) end(); }, 1000);
  setTimeout(spawn, 900);
};
const stop = () => { on = false; clearInterval(timer); clearTimeout(spawnT); sparks.forEach(s => s.el.remove()); sparks = []; ui.hidden = true; document.documentElement.classList.remove('is-gaming'); Robo.setGame(false); };
$q('.game__x').addEventListener('click', stop);
$q('.game__close').addEventListener('click', stop);
$q('.game__bigx').addEventListener('click', stop);
$q('.game__again').addEventListener('click', start);
$q('.game__end .btn--primary').addEventListener('click', stop);
addEventListener('keydown', e => { if (e.key === 'Escape' && !ui.hidden) stop(); });
// on a phone the game layer takes the finger, so dragging steers the robot instead of scrolling the page
ui.addEventListener('pointermove', () => {}, { passive: true });
document.addEventListener('click', e => { const t = e.target.closest('[data-play]'); if (t) { e.preventDefault(); start(); } });
return {
  start,
  step(rx, ry) {
    if (!on) return;
    for (const s of sparks.slice()) {
      if (Math.hypot(s.x - rx, s.y - ry) < 52) {
        sparks = sparks.filter(z => z !== s); score += s.v;
        s.el.classList.add('is-caught'); setTimeout(() => s.el.remove(), 320);
        $q('.game__score').textContent = score; Blip(s.v > 1 ? 1320 : 880); Robo.mood(s.v > 1 ? 'love' : 'surprised', 600);
        if (score >= GOAL && score - s.v < GOAL) Robo.talk('Task done! Keep going ⭐', 1800);
      }
    }
  }
};
})();

// the launcher: a "Play" pill beside the assistant, and a quick reply inside it
{
const btn = document.createElement('button');
btn.type = 'button'; btn.className = 'play-btn'; btn.setAttribute('data-play', '');
btn.innerHTML = '<span aria-hidden="true">🎮</span><span class="play-btn__t">Play with the robot</span>';
btn.setAttribute('aria-label', 'Play a game with the robot');
document.body.appendChild(btn);
}

// the hero robot's moods: happy under the pointer, sleepy when left alone, surprised when woken
{
const bot = document.getElementById('bot');
if (bot && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let last = performance.now();
  bot.addEventListener('pointerenter', () => Mood.set(bot, 'happy'));
  bot.addEventListener('pointerleave', () => { if (Mood.get(bot) === 'happy') Mood.set(bot, 'idle'); });
  const wake = () => { if (Mood.get(bot) === 'sleepy') Mood.set(bot, 'surprised', 900); last = performance.now(); };
  addEventListener('pointermove', wake, { passive: true }); addEventListener('pointerdown', wake, { passive: true }); addEventListener('scroll', wake, { passive: true });
  setInterval(() => { if (performance.now() - last > 14000 && Mood.get(bot) === 'idle') Mood.set(bot, 'sleepy'); }, 2000);
  // a hello wave once, a moment after the page opens
  setTimeout(() => Mood.set(bot, 'happy', 2200), 1200);
}
}
// the walking robot sleeps too when nobody moves for a while
{
const r = document.querySelector('.buddy svg');
if (r && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let last = performance.now();
  const wake = () => { if (Mood.get(r) === 'sleepy') Mood.set(r, 'surprised', 900); last = performance.now(); };
  addEventListener('pointermove', wake, { passive: true }); addEventListener('pointerdown', wake, { passive: true }); addEventListener('scroll', wake, { passive: true });
  setInterval(() => { if (performance.now() - last > 14000 && Mood.get(r) === 'idle' && !document.documentElement.classList.contains('is-gaming')) Mood.set(r, 'sleepy'); }, 2000);
}
}

// the robot invites people to play: once after a short while, again later if they ignore it
{
let tries = 0;
const ask = () => { if (tries > 2 || document.documentElement.classList.contains('is-gaming')) return; if (Robo.invite()) tries++; setTimeout(ask, 45000); };
setTimeout(ask, 12000);
}

// the home page chat with the robot: it thinks, then answers with a face to match
{
const f = document.getElementById('botF'), a = document.getElementById('botA'), i = document.getElementById('botI'), bot = document.getElementById('bot');
if (f && a && bot) {
  let busy = 0;
  const ask = q => {
    q = q.trim(); if (!q) return;
    clearTimeout(busy);
    Mood.set(bot, 'thinking'); a.classList.add('is-thinking'); a.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    busy = setTimeout(() => {
      a.classList.remove('is-thinking');
      const s = q.toLowerCase();
      let text, mood = 'happy';
      if (/play|game/.test(s)) { text = 'Yes! Let’s play. Catch the red sparks with me 🎮'; Mood.set(bot, 'love', 1800); a.innerHTML = text; setTimeout(() => Game.start(), 900); return; }
      if (/quote|price|cost|how much|budget/.test(s) && !/time|long/.test(s)) mood = 'happy';
      const hit = window.cazeraAnswer ? window.cazeraAnswer(q) : null;
      if (hit) { text = hit.a; if (/thank|great|cool/.test(s)) mood = 'love'; }
      else if (/bad|sad|angry|hate|problem|broken|not working/.test(s)) { text = 'Oh no, that sounds hard. Tell us about it on the <a href="contact.html#quote">quote form</a> and a person will help.'; mood = 'sad'; }
      else { text = 'Hmm, I’m not sure about that one. A person on the team can answer it: <a href="contact.html#quote">ask here</a>.'; mood = 'sad'; }
      a.innerHTML = text.replace(/\n/g, '<br>');
      Mood.set(bot, mood, 3200);
    }, 900 + Math.random() * 500);
  };
  f.addEventListener('submit', e => { e.preventDefault(); ask(i.value); i.value = ''; });
  document.querySelectorAll('[data-ask]').forEach(btn => btn.addEventListener('click', () => ask(btn.dataset.ask)));
  i.addEventListener('focus', () => { if (Mood.get(bot) === 'idle' || Mood.get(bot) === 'sleepy') Mood.set(bot, 'happy', 1500); });
}
}
