// Cazera Designs chat assistant: scripted answers that run in the page, no outside service
{
const $ = id => document.getElementById(id);
const MAIL = '<a href="contact.html">the contact page</a>';
const quick = ['Services', 'Pricing', 'How long?', 'SEO results', 'Talk to a person', 'Get a quote'];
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
  $('cbQ').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.textContent === 'Get a quote') { add('Get a quote', 'me'); startLead(); } else reply(b.textContent); });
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


// one robot: a female voice for its hello, shared by the hero robot and the walking robot
const Voice = (() => {
  let voice = null;
  const pick = () => {
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    const en = vs.filter(v => /^en/i.test(v.lang));
    voice = en.find(v => /female|samantha|zira|victoria|karen|moira|tessa|fiona|veena|heera|serena|susan|allison|ava|google uk english female|aria|jenny|libby|sonia|neerja/i.test(v.name))
         || en.find(v => /en-IN/i.test(v.lang)) || en[0] || vs[0] || null;
  };
  try { pick(); speechSynthesis.addEventListener('voiceschanged', pick); } catch (_) {}
  return { say(text) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      if (voice) u.voice = voice;
      u.pitch = 1.25; u.rate = 1;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (_) {}
  } };
})();

// the hero robot: a tap or click makes it jump, wave and say hello
{
const bot = document.getElementById('bot');
if (bot) {
  const box = bot.parentElement;
  const say = document.createElement('div'); say.className = 'bot-say'; say.setAttribute('aria-hidden', 'true'); box.appendChild(say);
  let t = 0;
  bot.addEventListener('click', () => {
    say.textContent = 'Hello! 👋 Welcome to Cazera Designs';
    box.classList.add('is-say'); bot.classList.remove('is-jump'); void bot.offsetWidth; bot.classList.add('is-jump');
    clearTimeout(t); t = setTimeout(() => box.classList.remove('is-say'), 2800);
    Voice.say('Hello! Welcome to Cazera Designs. Need a website?');
  });
  bot.addEventListener('animationend', e => { if (e.animationName === 'jump') bot.classList.remove('is-jump'); });
}
}

// the walking robot: the same robot, small at the foot of the screen once the hero is out of view (always on inner pages).
// It walks while the page scrolls (across the screen with the scroll), its eyes follow the pointer, a tap makes it jump and say hello.
{
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const b = document.createElement('div');
b.className = 'buddy';
b.setAttribute('aria-hidden', 'true');
b.innerHTML = `<div class="buddy__say"></div><div class="buddy__in"><svg viewBox="0 0 600 720">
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
      <rect class="bot__eye" x="208" y="190" width="56" height="74" rx="26" fill="url(#mEye)"/>
      <rect class="bot__eye" x="336" y="190" width="56" height="74" rx="26" fill="url(#mEye)"/>
      <path class="bot__happy" d="M210 236q26-34 52 0M338 236q26-34 52 0" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none"/>
    </g>
    <ellipse cx="200" cy="286" rx="18" ry="9" fill="#d7141a" opacity=".6"/><ellipse cx="400" cy="286" rx="18" ry="9" fill="#d7141a" opacity=".6"/>
    <path d="M282 292q18 14 36 0" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/>
  </g>
</svg></div>`;
document.body.appendChild(b);
const say = b.querySelector('.buddy__say'), eyes = b.querySelector('.buddy__eyes');
let x = 16, target = 16, lastY = scrollY, walkT = 0, sayT = 0, greeted = false;
const W = () => b.offsetWidth;
const room = () => Math.max(0, innerWidth - W() - (innerWidth < 640 ? 84 : 110)); // keeps clear of the chat button
const talk = (text, ms = 2400) => { say.textContent = text; b.classList.add('is-say'); clearTimeout(sayT); sayT = setTimeout(() => b.classList.remove('is-say'), ms); };
const jump = () => { b.classList.remove('is-jump'); void b.offsetWidth; b.classList.add('is-jump'); };
b.addEventListener('animationend', e => { if (e.animationName === 'jump') b.classList.remove('is-jump'); });
// show it only when the hero robot is off screen (or there is no hero robot)
const heroBot = document.getElementById('bot');
const show = on => { b.classList.toggle('is-on', on); if (on && !greeted) { greeted = true; setTimeout(() => { jump(); talk('Hello! 👋'); }, 400); } };
if (heroBot && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => show(!es[0].isIntersecting), { threshold: 0.15 });
  io.observe(heroBot);
} else show(true);
// walk with the scroll: across the screen as the page goes down, back as it goes up
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  target = 16 + p * room();
  b.classList.toggle('is-left', scrollY < lastY);
  lastY = scrollY;
  if (!still) { b.classList.add('is-walk'); clearTimeout(walkT); walkT = setTimeout(() => b.classList.remove('is-walk'), 220); }
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
const tick = () => {
  x += (target - x) * (still ? 1 : 0.12);
  b.style.transform = `translateX(${x.toFixed(1)}px)`;
  requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
// eyes follow the pointer or a touch
const look = (cx, cy) => {
  const r = b.getBoundingClientRect();
  const dx = Math.max(-1, Math.min(1, (cx - (r.left + r.width / 2)) / (innerWidth * 0.4)));
  const dy = Math.max(-1, Math.min(1, (cy - r.top) / (innerHeight * 0.6)));
  const flip = b.classList.contains('is-left') ? -1 : 1;
  eyes.style.transform = `translate(${dx * 30 * flip}px, ${dy * 20}px)`;
};
addEventListener('pointermove', e => look(e.clientX, e.clientY), { passive: true });
addEventListener('pointerdown', e => look(e.clientX, e.clientY), { passive: true });
// blink
if (!still) { const blink = () => { b.classList.add('is-blink'); setTimeout(() => b.classList.remove('is-blink'), 120); setTimeout(blink, 2600 + Math.random() * 3000); }; setTimeout(blink, 1500); }
// a tap or click: jump, happy eyes, and hello in a female voice
b.querySelector('svg').addEventListener('click', () => {
  jump(); b.classList.add('is-happy'); setTimeout(() => b.classList.remove('is-happy'), 1400);
  talk('Hello! 👋 Need a website?', 2600);
  Voice.say('Hello! Need a website? Tap get a free quote.');
});
}
