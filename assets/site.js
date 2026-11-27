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

// the walking buddy: walks the foot of the screen after the pointer (or a tap), jumps when you stop, says hello
{
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const b = document.createElement('div');
  b.className = 'buddy';
  b.setAttribute('aria-hidden', 'true');
  b.innerHTML = `<div class="buddy__say">Hello! 👋</div><div class="buddy__in"><svg viewBox="0 0 64 80">
    <g class="buddy__legs"><path class="buddy__leg--a" d="M25 60h5v14a2.5 2.5 0 0 1-5 0z" fill="#b9bbc2"/><path class="buddy__leg--b" d="M34 60h5v14a2.5 2.5 0 0 1-5 0z" fill="#9a9ca3"/></g>
    <rect x="17" y="40" width="30" height="24" rx="11" fill="#e9e9ec"/><circle cx="32" cy="52" r="4" fill="#d7141a"/>
    <line x1="32" y1="9" x2="32" y2="3" stroke="#b9bbc2" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="3" r="3.2" fill="#d7141a"/>
    <rect x="8" y="9" width="48" height="34" rx="15" fill="#f4f4f6"/><rect x="5" y="20" width="5" height="12" rx="2.5" fill="#b9bbc2"/><rect x="54" y="20" width="5" height="12" rx="2.5" fill="#b9bbc2"/>
    <rect x="13" y="14" width="38" height="24" rx="11" fill="#0d0d0f"/>
    <rect class="buddy__eye" x="21" y="20" width="7" height="10" rx="3.5" fill="#fff"/><rect class="buddy__eye" x="36" y="20" width="7" height="10" rx="3.5" fill="#fff"/>
    <path d="M29 33q3 2.4 6 0" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </svg></div>`;
  document.body.appendChild(b);
  const say = b.querySelector('.buddy__say');
  const W = () => b.offsetWidth;
  let x = 24, target = 24, moved = 0, stopT = 0, sayT = 0;
  const lines = ['Hello! 👋', 'Need a website?', 'Hi there!', 'Ask me anything!', 'Let’s grow your business'];
  const talk = (text, ms = 2200) => { say.textContent = text; b.classList.add('is-say'); clearTimeout(sayT); sayT = setTimeout(() => b.classList.remove('is-say'), ms); };
  const jump = () => { b.classList.remove('is-jump'); void b.offsetWidth; b.classList.add('is-jump'); };
  b.addEventListener('animationend', e => { if (e.animationName === 'jump') b.classList.remove('is-jump'); });
  const follow = cx => {
    target = Math.max(8, Math.min(innerWidth - W() - 8, cx - W() / 2));
    moved = performance.now();
    clearTimeout(stopT);
    stopT = setTimeout(() => { if (Math.abs(target - x) < 4) { jump(); if (Math.random() < .35) talk(lines[Math.floor(Math.random() * lines.length)]); } }, 900);
  };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') follow(e.clientX); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !b.contains(e.target)) follow(e.clientX); }, { passive: true });
  // walk: ease toward the target at a walking pace, face the way it goes
  const tick = () => {
    const d = target - x, step = Math.max(-4.2, Math.min(4.2, d * 0.08));
    if (Math.abs(d) > 1.5) { x += step; b.classList.add('is-walk'); b.classList.toggle('is-left', d < 0); }
    else b.classList.remove('is-walk');
    b.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // a tap or click: jump and say hello out loud
  b.querySelector('svg').addEventListener('click', () => {
    jump(); talk('Hello! 👋 Need a website?', 2600);
    try { const u = new SpeechSynthesisUtterance('Hello! Need a website?'); u.pitch = 1.6; u.rate = 1.05; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) {}
  });
  // blink now and then
  const blink = () => { b.classList.add('is-blink'); setTimeout(() => b.classList.remove('is-blink'), 120); setTimeout(blink, 2500 + Math.random() * 3000); };
  setTimeout(blink, 1500);
  // walk in and greet on arrival
  target = Math.min(innerWidth * 0.18, innerWidth - 80);
  setTimeout(() => { jump(); talk('Hello! 👋', 2400); }, 1400);
  addEventListener('resize', () => { target = Math.min(target, innerWidth - W() - 8); });
}
}
