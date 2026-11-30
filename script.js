(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.add('js');

  /* ---------- i18n: Spanish lives in the HTML, English here ---------- */
  var EN = {
    'skip': 'Skip to content', 'menu': 'Menu', 'close': 'Close',
    'nav.about': 'About', 'nav.thesis': 'Thesis', 'nav.structure': 'Structure', 'nav.portfolio': 'Portfolio', 'nav.team': 'Team', 'nav.partners': 'Partners', 'nav.contact': 'Contact',
    'hero.eyebrow': 'Holding · Monterrey, Mexico',
    'hero.tag': 'We build and operate real assets in Mexico.',
    'hero.sub': 'Industrial, residential, rental and hospitality. Patient capital, in-house operations.',
    'hero.cta': 'Contact us', 'hero.cta2': 'See group structure',
    'about.eyebrow': '01 — About us',
    'about.title': 'A family holding with institutional discipline.',
    'about.p1': 'Antracita Capital is a family and institutional holding company that invests its own and partners’ capital in real assets and in the companies that operate them.',
    'about.p2': 'Like anthracite, the purest coal, we look for solidity, density and permanence: tangible assets, clear structures and long-term relationships with partners, developers and tenants.',
    'about.p3': 'Headquartered in Monterrey, we focus exclusively on Mexico.',
    'thesis.eyebrow': '02 — Investment thesis',
    'thesis.title': 'Five convictions behind every decision.',
    'thesis.1t': 'Nearshoring and industrial demand', 'thesis.1d': 'Supply-chain relocation sustains demand for industrial buildings and logistics in northern Mexico.',
    'thesis.2t': 'Housing deficit', 'thesis.2d': 'Mexico carries a structural housing shortfall, for both ownership and rental.',
    'thesis.3t': 'Mid-sized cities', 'thesis.3d': 'Saltillo, the Bajío and other growing markets offer more efficient entry points than saturated ones.',
    'thesis.4t': 'Inflation-indexed rents', 'thesis.4d': 'Leases with inflation adjustments to preserve the real value of cash flow.',
    'thesis.5t': 'Technology applied to operations', 'thesis.5d': 'Automation and data to run each asset better, using the tools built by our own companies.',
    'struct.eyebrow': '03 — Group structure',
    'struct.title': 'Assets and operators under one roof.',
    'struct.root': 'Holding',
    'struct.re': 'Real estate investments',
    'struct.re1t': 'Industrial and logistics', 'struct.re1d': 'Buildings in Monterrey, Saltillo and the Bajío.',
    'struct.re2t': 'Residential', 'struct.re2d': 'Development and rental housing.',
    'struct.re3t': 'Hospitality and mixed-use', 'struct.re3d': 'Boutique hotels and mixed-use projects.',
    'struct.anzu': 'Anzu operating companies',
    'struct.ar': 'Rental property management with payment guarantee.',
    'struct.al': 'AI automation for Mexican companies.',
    'value.eyebrow': '04 — How we create value',
    'value.title': 'From land to operations, in control of the process.',
    'value.1t': 'Origination', 'value.1d': 'Direct access to opportunities through owners, developers and a local network.',
    'value.2t': 'Due diligence', 'value.2d': 'Legal, technical, financial and market analysis before committing capital.',
    'value.3t': 'Structuring', 'value.3d': 'Clear capital, debt and governance structures aligned with each partner.',
    'value.4t': 'Development', 'value.4d': 'Execution with local developers and close tracking of works, costs and timelines.',
    'value.5t': 'In-house operations', 'value.5d': 'Management and technology through Anzu Rentas and Anzu Labs.',
    'port.eyebrow': '05 — Portfolio',
    'port.title': 'Representative projects.',
    'port.lead': 'Illustrative. Detailed information available on request and under a confidentiality agreement.',
    'port.t1': 'Industrial', 'port.1t': 'Industrial building', 'port.1d': 'Class A building for light manufacturing and logistics · Monterrey, N.L.',
    'port.t2': 'Residential', 'port.2t': 'Residential development', 'port.2d': 'Housing development · Saltillo, Coah.',
    'port.t3': 'Hospitality', 'port.3t': 'Boutique hotel', 'port.3d': 'Boutique hotel and mixed-use · Monterrey, N.L.',
    'port.t4': 'Rental', 'port.4t': 'Rental portfolio', 'port.4d': 'Rental units managed by Anzu Rentas.',
    'crit.eyebrow': '06 — Investment criteria', 'crit.title': 'What we look for.',
    'crit.1t': 'Location', 'crit.1d': 'Markets with demonstrable demand in northern and central Mexico.',
    'crit.2t': 'Cash flow or rental potential', 'crit.2d': 'Assets with current cash flow or a clear path to generate it.',
    'crit.3t': 'Ticket size', 'crit.3d': 'MXN [X–Y] million per project.',
    'crit.4t': 'Horizon', 'crit.4d': '[3–7] years.',
    'crit.5t': 'Co-investment', 'crit.5d': 'With local developers, with aligned interests.',
    'team.eyebrow': '07 — Team', 'team.title': 'The people behind the assets.',
    'team.role': 'Founder', 'team.bio': 'Former BCG. MBA, Chicago Booth.',
    'team.open': 'Future partners', 'team.opend': 'Room for new partners and collaborators.',
    'par.eyebrow': '08 — For partners', 'par.title': 'We work with three kinds of partners.',
    'par.1t': 'Investors', 'par.1d': 'Capital seeking exposure to real assets in Mexico, with transparent structures and aligned interests.',
    'par.2t': 'Landowners and property owners', 'par.2d': 'Sale, contribution or joint-development options, with serious analysis and direct dealings.',
    'par.3t': 'Developers seeking capital', 'par.3d': 'Co-investment in projects with a clear team, location and plan.',
    'par.cta': 'Let’s talk →',
    'contact.eyebrow': '09 — Contact', 'contact.title': 'Let’s talk.', 'contact.mail': 'Email', 'contact.city': 'City',
    'form.name': 'Name', 'form.company': 'Company', 'form.interest': 'Type of interest', 'form.choose': 'Select…',
    'form.o1': 'Investor', 'form.o2': 'Landowner or property owner', 'form.o3': 'Developer', 'form.o4': 'Other',
    'form.email': 'Email address', 'form.msg': 'Message', 'form.send': 'Send message',
    'form.note': 'By submitting you agree to the processing of your data under our privacy notice.',
    'foot.privacy': 'Privacy notice',
    'foot.legal': 'This site is informational and does not constitute an offer of securities.',
    'priv.title': 'Privacy notice',
    'priv.p1': '<strong>Data controller.</strong> Antracita Capital, based in Monterrey, Nuevo León, Mexico, is responsible for processing your personal data under the Mexican Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).',
    'priv.p2': '<strong>Data and purposes.</strong> We collect your name, company, email and message to handle your request and follow up on potential business relationships. We do not collect sensitive data.',
    'priv.p3': '<strong>Transfers.</strong> We do not transfer your data to third parties, except service providers who support us or where required by law.',
    'priv.p4': '<strong>ARCO rights.</strong> You may exercise your rights of access, rectification, cancellation and opposition, or revoke your consent, by writing to contacto@antracitacapital.com.',
    'priv.p5': 'Reference text: must be reviewed by legal counsel before publication.',
    'msg.required': 'Please complete the required fields.', 'msg.email': 'Please enter a valid email.',
    'msg.opening': 'Opening your email app…', 'msg.sent': 'Thank you. We will be in touch.', 'msg.err': 'Could not send. Please email us directly.',
    'mail.subject': 'Website inquiry', 'mail.name': 'Name', 'mail.company': 'Company', 'mail.interest': 'Interest', 'mail.email': 'Email',
    'meta.title': 'Antracita Capital — Real assets in Mexico',
    'meta.desc': 'Antracita Capital is a family and institutional holding company based in Monterrey that invests in real assets in Mexico and owns the Anzu operating companies.'
  };
  var ES_X = {
    'msg.required': 'Completa los campos obligatorios.', 'msg.email': 'Ingresa un correo válido.',
    'msg.opening': 'Abriendo tu aplicación de correo…', 'msg.sent': 'Gracias. Nos pondremos en contacto.', 'msg.err': 'No se pudo enviar. Escríbenos directamente por correo.',
    'mail.subject': 'Contacto desde el sitio web', 'mail.name': 'Nombre', 'mail.company': 'Empresa', 'mail.interest': 'Interés', 'mail.email': 'Correo',
    'meta.title': 'Antracita Capital — Activos reales en México',
    'meta.desc': 'Antracita Capital es una holding familiar e institucional con sede en Monterrey que invierte en activos reales en México y es dueña de las empresas operativas Anzu.'
  };
  var ES = {}, nodes = [], ariaNodes = [];
  doc.querySelectorAll('[data-i18n]').forEach(function (el) { ES[el.dataset.i18n] = el.innerHTML; nodes.push(el); });
  doc.querySelectorAll('[data-i18n-aria]').forEach(function (el) { ES[el.dataset.i18nAria] = el.getAttribute('aria-label'); ariaNodes.push(el); });
  for (var k in ES_X) ES[k] = ES_X[k];
  var lang = 'es';
  function t(key) { return (lang === 'en' ? EN : ES)[key] || ES[key] || key; }

  function setLang(l, persist) {
    lang = l === 'en' ? 'en' : 'es';
    root.lang = lang;
    nodes.forEach(function (el) { el.innerHTML = t(el.dataset.i18n); });
    ariaNodes.forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    doc.title = t('meta.title');
    var d = doc.querySelector('meta[name=description]'); if (d) d.content = t('meta.desc');
    doc.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var og = doc.querySelector('meta[property="og:locale"]'); if (og) og.content = lang === 'en' ? 'en_US' : 'es_MX';
    if (persist) { try { localStorage.setItem('lang', lang); } catch (e) {} }
  }
  var initial = null;
  try { initial = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang'); } catch (e) {}
  if (!initial) initial = (navigator.language || 'es').slice(0, 2);
  if (initial === 'en') setLang('en');
  doc.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
  });

  /* ---------- nav ---------- */
  var nav = doc.querySelector('.nav'), burger = doc.querySelector('.burger'), menu = doc.getElementById('menu');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o));
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- scroll reveal ---------- */
  var rev = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    rev.forEach(function (el) {
      var sib = el.parentElement.querySelectorAll(':scope > .reveal');
      el.style.setProperty('--d', (Array.prototype.indexOf.call(sib, el) * 0.08) + 's');
      io.observe(el);
    });
  } else rev.forEach(function (el) { el.classList.add('in'); });

  /* ---------- privacy dialog ---------- */
  var dlg = doc.getElementById('privacy');
  doc.querySelector('[data-open=privacy]').addEventListener('click', function (e) {
    e.preventDefault();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- partner CTAs preselect interest ---------- */
  doc.querySelectorAll('[data-interest]').forEach(function (a) {
    a.addEventListener('click', function () { doc.getElementById('f-int').value = a.dataset.interest; });
  });

  /* ---------- contact form ----------
     Set data-endpoint on <form> (e.g. a Formspree URL) to POST via fetch.
     Without an endpoint it falls back to the user's email client (mailto). */
  var form = doc.getElementById('form'), status = form.querySelector('.form__status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'interest', 'email', 'message'].forEach(function (n) {
      var bad = !f[n].value.trim(); f[n].setAttribute('aria-invalid', bad); if (bad) ok = false;
    });
    if (!ok) { status.textContent = t('msg.required'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value)) { f.email.setAttribute('aria-invalid', 'true'); status.textContent = t('msg.email'); return; }
    if (f.website.value) return; // honeypot
    var endpoint = form.dataset.endpoint;
    if (endpoint) {
      fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw 0; status.textContent = t('msg.sent'); form.reset(); })
        .catch(function () { status.textContent = t('msg.err'); });
    } else {
      var intLabel = f.interest.options[f.interest.selectedIndex].text;
      var body = t('mail.name') + ': ' + f.name.value + '\n' + t('mail.company') + ': ' + f.company.value + '\n' +
        t('mail.interest') + ': ' + intLabel + '\n' + t('mail.email') + ': ' + f.email.value + '\n\n' + f.message.value;
      status.textContent = t('msg.opening');
      location.href = 'mailto:contacto@antracitacapital.com?subject=' + encodeURIComponent(t('mail.subject')) + '&body=' + encodeURIComponent(body);
    }
  });
  form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });

  doc.getElementById('year').textContent = new Date().getFullYear();
})();
