"""Builds the four Cazera Designs pages from one shared shell (nav, head, footer, chat).
Run: python3 tools/build.py  (writes index.html, services.html, about.html, contact.html)"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ARROW = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>'
PAGES = [("index.html", "Home"), ("services.html", "Services"), ("about.html", "About"), ("contact.html", "Contact")]


def head(title, desc, moments=(), fx=False):
    pre = ""
    if moments:
        pre = ("<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>\n"
               '<link rel="modulepreload" href="assets/moments/moments.js">\n<link rel="modulepreload" href="assets/moments/lib.js">\n'
               + "".join(f'<link rel="modulepreload" href="assets/moments/{m}/moment.js">\n' for m in moments))
    return f'''<!doctype html>
<html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0a0a0b">
<meta name="color-scheme" content="dark">
<!-- <link rel="canonical" href="https://[the client's domain]/"> -->
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/icons/icon.css">
<style>
:root {{
  --p-bg: #0a0a0b; --p-surface: #151517; --p-ink: #f4f4f5; --p-muted: #a1a3aa;
  --p-accent: #e3191f; --p-accent-ink: #ffffff; --p-action: #e3191f; --p-action-ink: #ffffff;
  --p-inv-bg: #000000; --p-inv-surface: #121214; --p-inv-ink: #ffffff; --p-inv-muted: #a1a3aa;
  --p-inv-accent: #e3191f; --p-inv-accent-ink: #ffffff; --p-inv-action: #e3191f; --p-inv-action-ink: #ffffff;
  --font-display: "Figtree", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
}}
</style>
<link rel="stylesheet" href="assets/site.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="assets/backgrounds/backgrounds.js"></script>
{pre}</head>
<body>
<!-- type: service (an agency; site-kind other)
     deal: hero split, nav-centre, close-type, footer-columns (footer-visit dealt, but the brief gives no address), rhythm space, buttons arrow, mark arc
     palette: the client's red, white and black through start.mjs brand; type figtree
     effect: grid-pulse in the home hero, asked for in the brief ("a background AI animation"); waived for kind other
     moments: word-highlight and pinned-chapters on the home page -->
'''


def nav(current):
    links = "\n".join(
        f'      <div class="nav__item"><a class="nav__link" href="{href}"{" aria-current=\"page\"" if name == current and href != "index.html" else ""}>{name}</a></div>'
        for href, name in PAGES)
    return f'''<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="index.html"><span class="mark" data-mark="arc" aria-hidden="true"></span>Cazera Designs</a>
    <nav class="nav__links" aria-label="Main">
{links}
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="contact.html#quote">Get a free quote</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>
'''


def footer(close_h="Get a free quote", close_p="Tell us what you need and we reply within one working day with a plan and a price.", close_href="contact.html#quote"):
    close = "" if close_h is None else f'''    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">{close_h}</h2>
        <p>{close_p}</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="{close_href}">Get a free quote{ARROW}</a>
    </div>
'''
    return f'''<footer class="footer closing" id="contact-footer"{' aria-labelledby="close-h"' if close_h else ' aria-label="Site links"'}>
  <div class="wrap">
{close}    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="index.html"><span class="mark" data-mark="arc" aria-hidden="true"></span>Cazera Designs</a>
          <p class="footer__lede">Websites, SEO and digital marketing for growing businesses.</p>
        </div>
        <div class="span-2 footer__col"><h3>Services</h3><ul><li><a href="services.html#web">Websites</a></li><li><a href="services.html#seo">SEO</a></li><li><a href="services.html#marketing">Marketing</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Studio</h3><ul><li><a href="about.html">About</a></li><li><a href="index.html#process">Process</a></li><li><a href="services.html#pricing">Pricing</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Help</h3><ul><li><a href="index.html#faq">Questions</a></li><li><a href="contact.html#next">After you write</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Contact</h3><ul><li><a href="contact.html#quote">Get a quote</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Cazera Designs</span><a href="privacy.html">Privacy</a>
        <div class="socials"></div>
      </div>
    </div>
  </div>
</footer>

<button class="cb-btn" id="cbBtn" type="button" aria-expanded="false" aria-controls="cb"><i aria-hidden="true"></i><span>Ask a question</span></button>
<section class="cb" id="cb" role="dialog" aria-label="Cazera Designs assistant">
  <div class="cb-hd"><div><b>Cazera assistant</b><small>Answers in a second</small></div><button class="cb-x" id="cbX" type="button" aria-label="Close the assistant">×</button></div>
  <div class="cb-log" id="cbLog" aria-live="polite"></div>
  <div class="cb-q" id="cbQ"></div>
  <form class="cb-in" id="cbF"><input id="cbI" autocomplete="off" placeholder="Ask about websites, SEO or ads" aria-label="Your question"><button type="submit" aria-label="Send">➤</button></form>
</section>

<nav class="actionbar" aria-label="Quick actions">
  <a class="btn btn--primary" href="contact.html#quote">Get a free quote</a>
</nav>

<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
<script src="assets/site.js" defer></script>
</body>
</html>
'''


def tools_list():
    tools = [("wordpress", "WordPress"), ("shopify", "Shopify"), ("woocommerce", "WooCommerce"), ("nextjs", "Next.js"),
             ("figma", "Figma"), ("google-analytics", "Google Analytics"), ("google-ads", "Google Ads"), ("meta", "Meta Ads"),
             ("instagram", "Instagram"), ("whatsapp", "WhatsApp"), ("mailchimp", "Mailchimp"), ("vercel", "Vercel")]
    return '<ul class="tools">' + "".join(f'<li><img src="assets/icons/tools/{i}.svg" alt="" width="28" height="28">{n}</li>' for i, n in tools) + '</ul>'


FAQ_HOME = [
    ("How long does a website take?", "Most business websites go live in 3 to 5 weeks from the first call. Online stores and custom builds take longer, and you get a dated plan before we start."),
    ("Can I edit the website myself?", "Yes. We build on platforms you can update without code, and we show you how to change text, pictures and products."),
    ("When does SEO start to work?", "Technical fixes can help within weeks. Ranking for competitive searches takes several months of steady work, and you get a plain report every month."),
    ("Who owns the website and the accounts?", "You do. The domain, hosting, website files and your Google and ad accounts are set up in your name."),
]


def faq(items):
    return '<div class="faq span-6 start-7">' + "".join(f'<div class="faq__item"><h3>{q}</h3><p>{a}</p></div>' for q, a in items) + '</div>'


# ---------------------------------------------------------------- home
home = head("Cazera Designs: websites, SEO and digital marketing for growing businesses",
            "Cazera Designs designs and builds fast business websites, then brings in customers with SEO, Google Ads and Meta Ads.",
            moments=("word-highlight", "pinned-chapters"), fx=True) + nav("Home") + f'''
<main id="top">
  <section class="hero hero--split ground-inverse" data-enter data-fx="grid-pulse" data-fx-seed="27" data-fx-params='{{"calm":0.7,"calmX":0.22,"calmY":0.5,"pulses":7}}' aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>Taking new projects for January</p>
        <h1 id="hero-h">Web design, SEO and ads for local firms</h1>
        <p class="hero__lead">We design and build your website, then bring in customers through Google search and paid ads. Built on WordPress, Shopify or Next.js, live in <span data-assumed>3 to 5 weeks</span>.</p>
        <div class="btn-row"><a class="btn btn--primary" href="contact.html#quote">Get a free quote{ARROW}</a><a class="btn btn--secondary" href="services.html">See the services</a></div>
      </div>
      <div class="hero__media hero__bot span-6 start-7">
        <svg class="bot robo" id="bot" data-mood="idle" viewBox="0 0 600 720" role="img" aria-label="Cazera's robot assistant, watching your pointer">
          <defs>
            <linearGradient id="bShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e9e9ec"/><stop offset="1" stop-color="#b9bbc2"/></linearGradient>
            <linearGradient id="bShell2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f7f9"/><stop offset="1" stop-color="#c4c6cc"/></linearGradient>
            <linearGradient id="bScreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1b1f"/><stop offset="1" stop-color="#060607"/></linearGradient>
            <radialGradient id="bGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3b41" stop-opacity=".9"/><stop offset="1" stop-color="#d7141a" stop-opacity="0"/></radialGradient>
            <radialGradient id="bEye" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#ffe9ea"/><stop offset="1" stop-color="#ff9aa0"/></radialGradient>
            <filter id="bBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
          </defs>
          <ellipse class="bot__shadow" cx="300" cy="676" rx="130" ry="18" fill="#000" opacity=".55" filter="url(#bBlur)"/>
          <g class="bot__float">
            <g class="bot__legs"><rect class="bot__leg bot__leg--a" x="252" y="598" width="30" height="58" rx="15" fill="url(#bShell)"/><rect class="bot__leg bot__leg--b" x="318" y="598" width="30" height="58" rx="15" fill="url(#bShell)"/></g>
            <g class="bot__body">
              <path d="M190 470c0-50 40-86 110-86s110 36 110 86v70c0 52-48 86-110 86s-110-34-110-86z" fill="url(#bShell2)"/>
              <path d="M214 480c0-36 34-62 86-62s86 26 86 62v40c0 40-38 66-86 66s-86-26-86-66z" fill="#0d0d0f"/>
              <circle class="bot__core" cx="300" cy="500" r="26" fill="url(#bGlow)"/>
              <circle cx="300" cy="500" r="11" fill="#ff4a50"/>
              <g class="bot__arm bot__arm--l"><path d="M196 470c-34 8-56 40-52 78 2 16 22 18 28 4 6-20 16-38 34-48z" fill="url(#bShell)"/></g>
              <g class="bot__arm bot__arm--r"><path d="M404 470c34 8 56 40 52 78-2 16-22 18-28 4-6-20-16-38-34-48z" fill="url(#bShell)"/></g>
            </g>
            <rect x="276" y="352" width="48" height="44" rx="12" fill="#2a2a2f"/>
            <g class="bot__head" id="botHead">
              <line x1="300" y1="92" x2="300" y2="44" stroke="#c4c6cc" stroke-width="8" stroke-linecap="round"/>
              <circle class="bot__led" cx="300" cy="36" r="15" fill="#d7141a"/>
              <circle class="bot__ledglow" cx="300" cy="36" r="34" fill="url(#bGlow)"/>
              <rect x="112" y="186" width="44" height="96" rx="22" fill="#b9bbc2"/>
              <rect x="444" y="186" width="44" height="96" rx="22" fill="#b9bbc2"/>
              <rect x="128" y="86" width="344" height="282" rx="120" fill="url(#bShell)"/>
              <rect x="160" y="128" width="280" height="200" rx="92" fill="url(#bScreen)"/>
              <path d="M196 150c40-14 120-16 180-4" stroke="#fff" stroke-opacity=".12" stroke-width="10" stroke-linecap="round" fill="none"/>
              <g class="bot__face" id="botFace">
<g class="bot__eyes" id="botEyes">
  <rect class="bot__eye r-eye r-eye--l" x="208" y="190" width="56" height="74" rx="26" fill="url(#bEye)"/>
  <rect class="bot__eye r-eye r-eye--r" x="336" y="190" width="56" height="74" rx="26" fill="url(#bEye)"/>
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
            </g>
          </g>
        </svg>
        <div class="bot-chat">
          <p class="bot-chat__a" id="botA" role="status" aria-live="polite">Hi! I’m the Cazera robot. Ask me about websites, SEO or ads.</p>
          <form class="bot-chat__f" id="botF">
            <label class="bot-chat__l" for="botI">Ask the robot</label>
            <input id="botI" name="q" autocomplete="off" placeholder="Ask me: how much is a website?">
            <button type="submit" aria-label="Send to the robot"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          </form>
          <div class="bot-chat__q"><button type="button" data-ask="What services do you offer?">Services</button><button type="button" data-ask="How much does a website cost?">Pricing</button><button type="button" data-ask="How long does it take?">Timeline</button><button type="button" data-play>Play with me</button></div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <div class="section-head"><h2 id="services-h">Four services under one roof. <span class="muted">Take one, or let one team run all four.</span></h2></div>
      <div class="grid svc">
        <a class="card card--open span-6" href="services.html#web"><h3>Website design</h3><p>Pages planned around what your customers look for, designed for the phone first and checked with you at every step.</p><div class="panel"><img src="assets/icons/tools/figma.svg" alt="Figma" width="36" height="36"><span class="k">Design in Figma, reviewed with you</span></div></a>
        <a class="card card--open span-6" href="services.html#web"><h3>Development and stores</h3><p>Fast, secure sites on WordPress, Shopify or code, with payments, booking or WhatsApp where you need them.</p><div class="panel"><img src="assets/icons/tools/wordpress.svg" alt="WordPress" width="36" height="36"><img src="assets/icons/tools/shopify.svg" alt="Shopify" width="36" height="36"><img src="assets/icons/tools/nextjs.svg" alt="Next.js" width="36" height="36"><span class="k">Built on the platform that fits</span></div></a>
        <a class="card card--open span-6" href="services.html#seo"><h3>Google search rankings</h3><p>Technical fixes, page content and a tuned Google Business Profile, so people nearby find you first.</p><div class="panel"><img src="assets/icons/tools/google-analytics.svg" alt="Google Analytics" width="36" height="36"><span class="k">Monthly ranking and traffic report</span></div></a>
        <a class="card card--open span-6" href="services.html#marketing"><h3>Digital marketing</h3><p>Google Ads, Meta Ads and social posts, with tracking that shows which campaign brought each enquiry.</p><div class="panel"><img src="assets/icons/tools/google-ads.svg" alt="Google Ads" width="36" height="36"><img src="assets/icons/tools/meta.svg" alt="Meta" width="36" height="36"><img src="assets/icons/tools/instagram.svg" alt="Instagram" width="36" height="36"><span class="k">Ads that report every lead</span></div></a>
      </div>
    </div>
  </section>

  <section class="section statement" id="approach" data-moment="word-highlight" aria-label="Our approach">
    <div class="wrap">
      <p class="t-label">Our approach</p>
      <p class="mo-wh__text">A website should work like your best salesperson: quick on a phone, easy to find on Google and clear about what you sell, so the visitors you pay for become <strong>calls, visits and orders</strong>.</p>
    </div>
  </section>

  <section class="section" id="process" style="--h: 2; --hm: 3" data-moment="pinned-chapters" aria-labelledby="process-h">
    <div class="wrap mo-pc__grid">
      <div class="mo-pc__text">
        <h2 id="process-h">Your project, from plan to launch</h2>
        <ol class="mo-pc__steps">
          <li class="mo-pc__step"><h3>Plan, week 1</h3><p>A call about your business and customers, then a sitemap, keyword list and a written quote you sign off.</p><figure class="mo-pc__visual"><img src="assets/img/step-discover.svg" alt="A project brief beside a sitemap of the planned pages" width="1200" height="800"></figure></li>
          <li class="mo-pc__step"><h3>Design, weeks 2 and 3</h3><p>Page designs for phone and desktop, changed with your notes until every page reads right.</p><figure class="mo-pc__visual"><img src="assets/img/step-design.svg" alt="A page design with a dark hero, a red button and three service cards" width="1200" height="800"></figure></li>
          <li class="mo-pc__step"><h3>Build and launch, weeks 3 to 5</h3><p>Development, speed and SEO checks, tracking and your Google Business Profile, then a careful go-live.</p><figure class="mo-pc__visual"><img src="assets/img/step-build.svg" alt="Website code beside launch checks for speed, SEO and tracking" width="1200" height="800"></figure></li>
          <li class="mo-pc__step"><h3>Growth reports, every month</h3><p>SEO, ads and content work, with a report on visits, rankings and enquiries in plain words.</p><figure class="mo-pc__visual"><img src="assets/img/step-grow.svg" alt="A monthly report with enquiry figures and a rising traffic line" width="1200" height="800"></figure></li>
        </ol>
      </div>
      <div class="mo-pc__visuals frame"></div>
    </div>
  </section>

  <section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap grid grid--top">
      <div class="span-5"><h2 id="faq-h">Questions before you start</h2></div>
      {faq(FAQ_HOME)}
    </div>
  </section>
</main>
''' + footer()

# ---------------------------------------------------------------- services
services = head("Services: websites, SEO and digital marketing | Cazera Designs",
                "Website design and development, online stores, SEO and Google and Meta ads from Cazera Designs, with fixed prices for websites and monthly plans for growth.") + nav("Services") + f'''
<main id="top">
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>Fixed prices for websites</p>
        <h1 id="hero-h">Website, SEO and ad services for small businesses</h1>
        <p class="hero__lead">A website is one fixed-price project. SEO and ads are monthly plans you can stop with a month's notice. Each one starts with a written quote.</p>
        <div class="btn-row"><a class="btn btn--primary" href="contact.html#quote">Get a free quote{ARROW}</a><a class="btn btn--secondary" href="#pricing">See the prices</a></div>
      </div>
      <div class="hero__media span-6 start-7">
        <img src="assets/img/step-design.svg" alt="A page design with a dark hero, a red button and three service cards" fetchpriority="high" data-source="illustration" data-subject="a website design by the studio">
      </div>
    </div></div>
  </section>

  <section class="section" id="web" aria-labelledby="web-h">
    <div class="wrap grid grid--top">
      <div class="span-5 section-head"><h2 id="web-h">Websites and online stores</h2><p>Designed around what your customers search for, built to load fast on a phone and easy for you to edit.</p></div>
      <ul class="rows span-6 start-7">
        <li><span class="rows__name">Business website<small>Up to 15 pages, contact form, WhatsApp button and Google Business Profile</small></span><span class="rows__value">3 to 5 weeks</span></li>
        <li><span class="rows__name">Online store<small>Shopify or WooCommerce with payments, shipping and product pages set up for search</small></span><span class="rows__value">5 to 8 weeks</span></li>
        <li><span class="rows__name">Landing page<small>One page for a campaign, with tracking for Google and Meta ads</small></span><span class="rows__value">1 week</span></li>
        <li><span class="rows__name">Redesign<small>Your current site moved to a faster, clearer design without losing its search rankings</small></span><span class="rows__value">3 to 6 weeks</span></li>
        <li><span class="rows__name">Care and hosting<small>Hosting, backups, security updates and small text changes each month</small></span><span class="rows__value">Monthly</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="seo" aria-labelledby="seo-h">
    <div class="wrap grid grid--top">
      <div class="span-5 section-head"><h2 id="seo-h">Search engine optimisation</h2><p>So people nearby find you on Google before they find a competitor.</p></div>
      <ul class="rows span-6 start-7">
        <li><span class="rows__name">SEO audit<small>Speed, mobile, indexing and broken links checked, with a list of fixes in order</small></span><span class="rows__value">Week 1</span></li>
        <li><span class="rows__name">On-page SEO<small>Titles, headings, page text and schema written for the searches you want</small></span><span class="rows__value">Monthly</span></li>
        <li><span class="rows__name">Local SEO<small>Google Business Profile, map listing, reviews plan and local pages</small></span><span class="rows__value">Monthly</span></li>
        <li><span class="rows__name">Content<small>Blog articles and service pages that answer what your customers ask</small></span><span class="rows__value">2 to 4 a month</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="marketing" aria-labelledby="marketing-h">
    <div class="wrap grid grid--top">
      <div class="span-5 section-head"><h2 id="marketing-h">Digital marketing</h2><p>Paid ads and social media, with tracking that shows what each rupee brought in.</p></div>
      <ul class="rows span-6 start-7">
        <li><span class="rows__name">Google Ads<small>Search and map ads for the people already looking for what you sell</small></span><span class="rows__value">Monthly</span></li>
        <li><span class="rows__name">Meta Ads<small>Facebook and Instagram campaigns with audiences, creatives and testing</small></span><span class="rows__value">Monthly</span></li>
        <li><span class="rows__name">Social media<small>Planned posts and designs for Instagram and Facebook</small></span><span class="rows__value">12 posts a month</span></li>
        <li><span class="rows__name">Email and WhatsApp<small>Offers and updates to the customers who asked to hear from you</small></span><span class="rows__value">Monthly</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="pricing" aria-labelledby="pricing-h">
    <div class="wrap">
      <div class="section-head"><h2 id="pricing-h">Starting prices. <span class="muted">Your written quote sets the final figure before any work starts.</span></h2></div>
      <div class="grid grid--top">
        <div class="span-6"><h3>Websites, one payment</h3>
          <ul class="rows">
            <li><span class="rows__name">Starter<small>Up to 5 pages for a new business</small></span><span class="rows__value" data-assumed>from ₹18,000</span></li>
            <li><span class="rows__name">Business<small>Up to 15 pages, full SEO setup and tracking</small></span><span class="rows__value" data-assumed>from ₹45,000</span></li>
            <li><span class="rows__name">Online store<small>Up to 100 products, payments and shipping</small></span><span class="rows__value" data-assumed>from ₹85,000</span></li>
          </ul></div>
        <div class="span-6"><h3>Growth, every month</h3>
          <ul class="rows">
            <li><span class="rows__name">SEO<small>Fixes, 10 keywords, 2 articles and a report</small></span><span class="rows__value" data-assumed>from ₹14,000</span></li>
            <li><span class="rows__name">Growth<small>SEO plus Google Ads and a landing page</small></span><span class="rows__value" data-assumed>from ₹30,000</span></li>
            <li><span class="rows__name">Full marketing<small>SEO, Google and Meta Ads, and social media</small></span><span class="rows__value" data-assumed>from ₹60,000</span></li>
          </ul></div>
      </div>
    </div>
  </section>

  <section class="section" id="faq" aria-labelledby="faq-h">
    <div class="wrap grid grid--top">
      <div class="span-5"><h2 id="faq-h">Questions about the services</h2></div>
      {faq([("Is the ad budget in the monthly price?", "No. The plan pays for our work. Your ad spend goes straight to Google or Meta, so you always control it."),
            ("How do payments work?", "Websites are half at the start and half at launch. Monthly plans are billed each month and stop with a month's notice."),
            ("Can I start with one service?", "Yes. Many clients start with a website and add SEO or ads once it is live."),
            ("Do you write the page text?", "Yes. We write it with you from a short call, or edit the text you already have.")])}
    </div>
  </section>
</main>
''' + footer()

# ---------------------------------------------------------------- about
about = head("About Cazera Designs: a web, SEO and marketing studio",
             "Cazera Designs is a small studio that builds websites and runs SEO and ads for local businesses, with one team from the first call to the monthly report.") + nav("About") + f'''
<main id="top">
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>One team, start to finish</p>
        <h1 id="hero-h">A web and marketing studio for local businesses</h1>
        <p class="hero__lead">The people who plan your website also build it, rank it on Google and run your ads, so nothing gets lost between agencies.</p>
        <div class="btn-row"><a class="btn btn--primary" href="contact.html#quote">Get a free quote{ARROW}</a><a class="btn btn--secondary" href="services.html">See the services</a></div>
      </div>
      <div class="hero__media span-6 start-7">
        <img src="assets/img/step-discover.svg" alt="A project brief beside a sitemap of the planned pages" fetchpriority="high" data-source="illustration" data-subject="a project plan by the studio">
      </div>
    </div></div>
  </section>

  <section class="section" id="how" aria-labelledby="how-h">
    <div class="wrap">
      <div class="section-head"><h2 id="how-h">How we work with you. <span class="muted">Three promises we keep on every project.</span></h2></div>
      <div class="grid">
        <article class="card card--open span-4"><h3>A written quote first</h3><p>You see the pages, the timeline and the price in writing before any work starts. The price only changes if you change the plan.</p></article>
        <article class="card card--open span-4"><h3>You own everything</h3><p>Your domain, hosting, website files and Google and ad accounts are set up in your name from day one.</p></article>
        <article class="card card--open span-4"><h3>Reports in plain words</h3><p>Each month: visits, rankings and enquiries, what we did and what comes next, on one page.</p></article>
      </div>
    </div>
  </section>

  <section class="section" id="who" aria-labelledby="who-h">
    <div class="wrap grid grid--top">
      <div class="span-5 section-head"><h2 id="who-h">Who we build for</h2><p>Businesses whose customers search for them nearby and decide on a phone.</p></div>
      <ul class="rows span-6 start-7">
        <li><span class="rows__name">Clinics and health<small>Service pages, appointment booking and local search</small></span></li>
        <li><span class="rows__name">Restaurants and cafes<small>Menus, table booking and the map listing</small></span></li>
        <li><span class="rows__name">Shops and brands<small>Online stores with payments, product SEO and shopping ads</small></span></li>
        <li><span class="rows__name">Trades and services<small>Clear pages, quick enquiry forms and Google Ads for the area</small></span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="tools" aria-labelledby="tools-h">
    <div class="wrap">
      <div class="section-head"><h2 id="tools-h">The tools we work in</h2></div>
      {tools_list()}
    </div>
  </section>
</main>
''' + footer()

# ---------------------------------------------------------------- contact
contact = head("Contact Cazera Designs: get a free website and marketing quote",
               "Ask Cazera Designs for a free quote on a website, SEO or ads. We reply within one working day with a plan and a price.") + nav("Contact") + f'''
<main id="top">
  <section class="hero hero--split" id="quote" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>Reply within one working day</p>
        <h1 id="hero-h">Get a free quote for your website or marketing</h1>
        <p class="hero__lead">Tell us about your business and what you need. We reply with questions or a plan, and a free 30-minute call if it helps.</p>
        <ul class="rows">
          <li><span class="rows__name">Email</span><span class="rows__value">hello@cazera.example</span></li>
          <li><span class="rows__name">Hours</span><span class="rows__value" data-assumed>Mon to Sat, 10 to 7</span></li>
        </ul>
      </div>
      <div class="span-6 start-7">
        <form class="form" action="mailto:hello@cazera.example" method="post" enctype="text/plain" data-endpoint="" data-sent="Your quote request is in. We reply within one working day." novalidate>
          <div class="field"><label for="f-name">Your name</label>
            <input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">
            <p class="field__error" id="f-name-err" hidden>Write your name so we know who to reply to.</p></div>
          <div class="field"><label for="f-email">Email</label>
            <input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="f-email-err">
            <p class="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
          <div class="field"><label for="f-svc">What you need</label>
            <select id="f-svc" name="service"><option>New website</option><option>Website redesign</option><option>Online store</option><option>SEO</option><option>Google or Meta ads</option><option>Not sure yet</option></select></div>
          <div class="field"><label for="f-msg">About your business</label>
            <textarea id="f-msg" name="message" required aria-describedby="f-msg-err"></textarea>
            <p class="field__error" id="f-msg-err" hidden>Write a line about your business and what you need.</p></div>
          <div class="btn-row"><button class="btn btn--primary" type="submit">Request a quote</button></div>
          <p class="form__status" role="status" data-form-status></p>
          <p class="t-small muted">We reply within one working day.</p>
        </form>
      </div>
    </div></div>
  </section>

  <section class="section" id="next" aria-labelledby="next-h">
    <div class="wrap">
      <div class="section-head"><h2 id="next-h">What happens after you write</h2></div>
      <div class="grid">
        <article class="card card--open span-4"><h3>We read and reply</h3><p>Within one working day, with questions or a first idea of the pages, the timeline and the price.</p></article>
        <article class="card card--open span-4"><h3>A free 30-minute call</h3><p>On video, phone or WhatsApp, to talk through your customers, your goals and your budget.</p></article>
        <article class="card card--open span-4"><h3>Your written quote</h3><p>The pages, the work, the dates and a fixed price. Nothing starts until you agree to it.</p></article>
      </div>
    </div>
  </section>
</main>
''' + footer(close_h=None)

privacy = head("Privacy at Cazera Designs", "How Cazera Designs handles the details you send through the quote form and the assistant on this website.") + nav("") + f'''
<main id="top">
  <section class="section" id="privacy" aria-labelledby="privacy-h">
    <div class="wrap grid grid--top">
      <div class="span-5"><h1 id="privacy-h">Privacy</h1></div>
      <div class="faq span-6 start-7">
        <div class="faq__item"><h2 class="t-card">What we collect</h2><p>Only what you type into the quote form or the assistant: your name, email and the note about your project.</p></div>
        <div class="faq__item"><h2 class="t-card">What we use it for</h2><p>To reply to your enquiry and prepare your quote. We never sell it or add you to a mailing list without asking.</p></div>
        <div class="faq__item"><h2 class="t-card">How long we keep it</h2><p>Until your enquiry is closed, or longer if you become a client and the details are part of the project.</p></div>
        <div class="faq__item"><h2 class="t-card">Removing your details</h2><p>Write to us from the contact page and we delete what we hold about you.</p></div>
      </div>
    </div>
  </section>
</main>
''' + footer(close_h=None)

for name, html in [("privacy.html", privacy), ("index.html", home), ("services.html", services), ("about.html", about), ("contact.html", contact)]:
    (ROOT / name).write_text(html, encoding="utf-8")
print("built 4 pages")
