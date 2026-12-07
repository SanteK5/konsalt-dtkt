/* =========================================================
   Консалт Дт Кт — скрипт сайту
   Що міняти: CONFIG (контакти, CRM, чернетка), PRICING (ціни),
   CLIENT_LOGOS (логотипи клієнтів).
   ========================================================= */

/* ---------------------------------------------------------
   CONFIG — контакти, посилання, режим чернетки, CRM
   --------------------------------------------------------- */
const CONFIG = {
  // true — показуємо плашку «Чернетка» і бейджі «приклад». Перед запуском: false
  draft: true,

  // Куди форма надсилає JSON (POST). Порожньо — демо-режим (нічого не відправляється, дані видно в консолі)
  endpoint: '',

  // Кабінет клієнта (CRM). Поки — сторінка-заглушка «скоро»
  cabinetUrl: 'cabinet.html',

  // Контакти — TEMP: усе уточнити у вуйка
  phone: '+380000000000',              // TEMP
  phoneDisplay: '+380 00 000 00 00',   // TEMP
  telegram: 'https://t.me/',           // TEMP: https://t.me/username
  viber: 'viber://chat?number=%2B380000000000',   // TEMP
  whatsapp: 'https://wa.me/380000000000',         // TEMP
  email: 'hello@example.com',          // TEMP
  address: 'м. Ужгород, бізнес-центр IDM', // TEMP уточнити: вулиця, номер і поверх офісу в БЦ IDM
  hours: 'Пн–Пт, 9:00–18:00',          // TEMP
  edrpou: '00000000',                  // TEMP
  mapQuery: 'Бізнес-центр IDM, Ужгород', // TEMP: звірити, що карта показує саме цю будівлю
};

/* ---------------------------------------------------------
   PRICING — чернеткові ціни калькулятора (грн/міс). TEMP: звірити з Андрієм
   --------------------------------------------------------- */
const PRICING = {
  base: {
    fop12: 1000,  // ФОП 1–2 група
    fop3: 1800,   // ФОП 3 група
    tov: 4500,    // ТОВ
  },
  perEmployee: 400,   // за кожного найманого працівника
  prro: 300,          // є ПРРО
  vat: 1500,          // платник ПДВ
  operations: { threshold: 50, surcharge: 600 }, // більше 50 операцій на місяць
  // Обмеження за законом (для підказок у калькуляторі)
  limits: {
    fop12: { maxEmployees: 10, vatAllowed: false },
    fop3: { maxEmployees: 50, vatAllowed: true },
    tov: { maxEmployees: 100, vatAllowed: true },
  },
  labels: { fop12: 'ФОП 1–2 групи', fop3: 'ФОП 3 групи', tov: 'ТОВ' },
};

/* ---------------------------------------------------------
   CLIENT_LOGOS — стрічка «Нам довіряють облік».
   TEMP: це вигадані нейтральні плейсхолдери. Справжні логотипи — лише з дозволу клієнтів.
   Формат: { name: 'Назва для читачів екрана', svg: '<svg …>…</svg>' }
   SVG — одноколірний, колір через currentColor, висота ~32px.
   --------------------------------------------------------- */
const LOGO_FONT = 'font-family="Onest, sans-serif"';
const CLIENT_LOGOS = [
  { name: 'Нордліс', svg: `<svg viewBox="0 0 150 32"><circle cx="14" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 5v22" stroke="currentColor" stroke-width="2"/><text x="34" y="22" ${LOGO_FONT} font-size="16" font-weight="500" letter-spacing="2" fill="currentColor">НОРДЛІС</text></svg>` },
  { name: 'Верх', svg: `<svg viewBox="0 0 110 32"><path d="M3 26 15 6l12 20z" fill="currentColor"/><text x="36" y="23" ${LOGO_FONT} font-size="21" font-weight="500" letter-spacing="-0.5" fill="currentColor">верх</text></svg>` },
  { name: 'Квадра Буд', svg: `<svg viewBox="0 0 170 32"><rect x="3" y="6" width="9" height="9" fill="currentColor"/><rect x="14" y="6" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="17" width="9" height="9" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="14" y="17" width="9" height="9" fill="currentColor"/><text x="34" y="22" ${LOGO_FONT} font-size="16" font-weight="500" letter-spacing="1" fill="currentColor">КВАДРА БУД</text></svg>` },
  { name: 'Річка', svg: `<svg viewBox="0 0 120 32"><path d="M2 12c5-5 9-5 14 0s9 5 14 0M2 21c5-5 9-5 14 0s9 5 14 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><text x="40" y="22" font-family="Georgia, serif" font-size="19" fill="currentColor">Річка</text></svg>` },
  { name: 'Ланка', svg: `<svg viewBox="0 0 120 32"><path d="M14 4l10 6v12l-10 6-10-6V10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="14" cy="16" r="3" fill="currentColor"/><text x="34" y="22" ${LOGO_FONT} font-size="18" font-weight="400" letter-spacing="0.5" fill="currentColor">ланка</text></svg>` },
  { name: 'Обрій', svg: `<svg viewBox="0 0 130 32"><path d="M3 22a12 12 0 0 1 24 0" fill="none" stroke="currentColor" stroke-width="2"/><path d="M1 26h28" stroke="currentColor" stroke-width="2"/><text x="38" y="22" ${LOGO_FONT} font-size="16" font-weight="500" letter-spacing="3" fill="currentColor">ОБРІЙ</text></svg>` },
  { name: 'Зерно і Ко', svg: `<svg viewBox="0 0 140 32"><g fill="currentColor"><circle cx="6" cy="9" r="2.4"/><circle cx="14" cy="9" r="2.4"/><circle cx="22" cy="9" r="2.4"/><circle cx="6" cy="17" r="2.4"/><circle cx="14" cy="17" r="2.4"/><circle cx="6" cy="25" r="2.4"/></g><text x="34" y="22" font-family="Georgia, serif" font-size="18" fill="currentColor">Зерно &amp; Ко</text></svg>` },
  { name: 'Грань', svg: `<svg viewBox="0 0 120 32"><path d="M14 3l11 13-11 13L3 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3v26M3 16h22" stroke="currentColor" stroke-width="1.2"/><text x="34" y="22" ${LOGO_FONT} font-size="17" font-weight="500" letter-spacing="1.5" fill="currentColor">ГРАНЬ</text></svg>` },
];

/* =========================================================
   Далі — логіка сторінки. Зазвичай міняти не потрібно.
   ========================================================= */
(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const params = new URLSearchParams(location.search);
  // ?motion=1 — примусово ввімкнути анімації (якщо в системі вимкнені ефекти анімації)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !params.has('motion');
  const hasGsap = () => typeof window.gsap !== 'undefined';
  const fmt = (n) => Math.round(n).toLocaleString('uk-UA');
  const headerH = () => ($('#header') ? $('#header').offsetHeight : 72);
  const hasIO = 'IntersectionObserver' in window;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Справжнє заломлення (SVG-фільтр у backdrop-filter) уміє лише Chromium; і лише на десктопі з мишею.
  // userAgentData є тільки в Chromium-браузерах (Chrome, Edge, Opera…)
  const isChromium = !!(navigator.userAgentData && navigator.userAgentData.brands && navigator.userAgentData.brands.some((b) => b.brand === 'Chromium'));
  const canRefract = isChromium && window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
  let syncHeader = null; // перерахувати стан шапки (меню відкрилось/закрилось)
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lenis = null;

  /* ---------- 1. Конфіг → сторінка ---------- */
  function applyConfig() {
    if (CONFIG.draft) {
      root.classList.add('is-draft');
      const note = $('.draft-note');
      if (note && sessionStorage.getItem('dtkt-draft-hidden') !== '1') note.hidden = false;
      $('.draft-note__close')?.addEventListener('click', () => {
        note.hidden = true;
        sessionStorage.setItem('dtkt-draft-hidden', '1');
      });
    }
    const setText = (el, text) => {
      const span = el.querySelector('span');
      (span || el).textContent = text;
    };
    $$('[data-config]').forEach((el) => {
      const key = el.dataset.config;
      switch (key) {
        case 'phone': el.href = 'tel:' + CONFIG.phone; setText(el, CONFIG.phoneDisplay); break;
        case 'email': el.href = 'mailto:' + CONFIG.email; el.textContent = CONFIG.email; break;
        case 'telegram': case 'viber': case 'whatsapp': el.href = CONFIG[key]; break;
        case 'mapLink': el.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.mapQuery); break;
        default: if (CONFIG[key] != null) el.textContent = CONFIG[key];
      }
    });
    $$('[data-cabinet-link]').forEach((a) => { a.href = CONFIG.cabinetUrl || 'cabinet.html'; });
    $$('[data-price]').forEach((el) => {
      const v = PRICING.base[el.dataset.price];
      if (v != null) el.textContent = fmt(v);
    });
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- 2. Шапка, меню, навігація ---------- */
  function initHeader() {
    const header = $('#header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = $('.burger');
    const menu = $('#mobile-menu');
    const setMenu = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
      burger.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
      // меню починається одразу під шапкою (над нею може бути плашка чернетки)
      if (open) menu.style.setProperty('--menu-top', Math.round(header.getBoundingClientRect().top + header.offsetHeight) + 'px');
      menu.hidden = !open;
      root.classList.toggle('menu-open', open);
      if (syncHeader) syncHeader();
      document.body.style.overflow = open ? 'hidden' : '';
      if (lenis) open ? lenis.stop() : lenis.start();
      if (open) menu.querySelector('a')?.focus();
    };
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) setMenu(false); });

    // Активний пункт меню
    const links = $$('.nav__list a');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.removeAttribute('aria-current'));
          map.get(en.target.id)?.setAttribute('aria-current', 'true');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  // Плавний перехід за якорями (з урахуванням шапки)
  function scrollToEl(target, focusEl) {
    const offset = -(headerH() + 12);
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.1 });
    else {
      const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), reduceMotion ? 0 : 800);
  }
  function initAnchors() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = id === 'top' ? 0 : document.getElementById(id);
      if (target == null) return;
      e.preventDefault();
      scrollToEl(target);
      history.pushState(null, '', '#' + id);
    });
  }

  /* ---------- 3. Логотипи клієнтів ---------- */
  function initLogos() {
    const track = $('#logos .marquee__track');
    if (!track) return;
    const item = (l, hidden) => `<li class="marquee__item"${hidden ? ' aria-hidden="true"' : ''}><span class="visually-hidden">${escapeHtml(l.name)}</span>${l.svg.replace('<svg ', '<svg aria-hidden="true" focusable="false" ')}</li>`;
    // Друга копія потрібна для безшовної стрічки; читачі екрана її пропускають
    track.innerHTML = CLIENT_LOGOS.map((l) => item(l, false)).join('') + CLIENT_LOGOS.map((l) => item(l, true)).join('');
    if (reduceMotion) { root.classList.add('no-marquee'); return; }
    // Поза екраном стрічка стоїть: інакше браузер щокадру перераховує її, навіть коли її не видно
    const box = track.closest('.marquee');
    if (box && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => box.classList.toggle('is-off', !e.isIntersecting)).observe(box);
    }
  }

  /* ---------- 4. Калькулятор ---------- */
  const calc = { type: 'fop12', employees: 0, prro: false, vat: false, operations: 30, estimate: PRICING.base.fop12 };
  let calcSelection = null; // що перенесли у форму
  let onCalcChange = null;  // нижня панель на телефоні показує поточну суму

  function estimate(s) {
    let sum = PRICING.base[s.type];
    sum += s.employees * PRICING.perEmployee;
    if (s.prro) sum += PRICING.prro;
    if (s.vat) sum += PRICING.vat;
    if (s.operations > PRICING.operations.threshold) sum += PRICING.operations.surcharge;
    return sum;
  }
  function calcSummary(s) {
    return `${PRICING.labels[s.type]}, працівників: ${s.employees}, ПРРО: ${s.prro ? 'так' : 'ні'}, ПДВ: ${s.vat ? 'так' : 'ні'}, операцій: ~${s.operations} → від ${fmt(s.estimate)} грн/міс`;
  }

  /* Сума-«барабан»: кожна цифра — вертикальна стрічка 0–9, що прокручується (translateY) до потрібної,
     з невеликою затримкою між розрядами. Для читачів екрана — звичайне число поруч (барабан прихований).
     «Зменшений рух» — просто число */
  function makeOdometer(el) {
    if (reduceMotion) return (v) => { el.textContent = fmt(v); };
    const sr = document.createElement('span'); sr.className = 'visually-hidden';
    const odo = document.createElement('span'); odo.className = 'odo'; odo.setAttribute('aria-hidden', 'true');
    el.textContent = ''; el.append(sr, odo);
    const STRIP = '<span class="odo__s">' + '0123456789'.split('').map((d) => `<span>${d}</span>`).join('') + '</span>';
    let shape = '';
    return (v) => {
      const text = fmt(v);
      sr.textContent = text;
      const sh = text.replace(/\d/g, '0');
      if (sh !== shape) {
        shape = sh;
        odo.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="odo__d">${STRIP}</span>` : `<span class="odo__sep">${ch}</span>`)).join('');
        void odo.offsetWidth; // нові стрічки стартують з «0» і прокручуються
      }
      const digits = text.replace(/\D/g, '');
      $$('.odo__s', odo).forEach((st, i) => {
        st.style.transitionDelay = (digits.length - 1 - i) * 45 + 'ms'; // молодші розряди рушають першими
        st.style.transform = `translateY(${-digits[i]}em)`;
      });
    };
  }

  function initCalc() {
    const form = $('#calc-form');
    if (!form) return;
    const emp = $('#calc-employees');
    const prro = $('#calc-prro');
    const vat = $('#calc-vat');
    const ops = $('#calc-ops');
    const opsOut = $('#calc-ops-out');
    const empNote = $('#calc-emp-note');
    const vatNote = $('#calc-vat-note');
    const lines = $('#receipt-lines');
    const sumEl = $('#calc-sum');
    const stepBtns = $$('.stepper__btn', form);
    let prevKeys = new Set(['base']);
    const setSum = makeOdometer(sumEl);

    const EMP_NOTES = {
      fop12: '1 група — без найманих працівників, 2 група — до 10.',
      fop3: 'Для 3 групи кількість працівників не обмежена.',
      tov: 'Скільки людей у штаті, включно з директором.',
    };

    function render() {
      const lim = PRICING.limits[calc.type];
      calc.employees = Math.max(0, Math.min(lim.maxEmployees, parseInt(emp.value, 10) || 0));
      emp.value = calc.employees;
      emp.max = lim.maxEmployees;
      stepBtns[0].disabled = calc.employees <= 0;
      stepBtns[1].disabled = calc.employees >= lim.maxEmployees;
      empNote.textContent = EMP_NOTES[calc.type];

      vat.disabled = !lim.vatAllowed;
      if (!lim.vatAllowed) vat.checked = false;
      vatNote.textContent = lim.vatAllowed ? 'Для ФОП 3 групи та ТОВ.' : 'ФОП 1–2 груп не можуть бути платниками ПДВ.';

      calc.prro = prro.checked;
      calc.vat = vat.checked;
      calc.operations = parseInt(ops.value, 10) || 0;
      opsOut.textContent = calc.operations >= 300 ? '300+' : calc.operations;
      ops.style.setProperty('--p', (calc.operations / 300) * 100 + '%');
      calc.estimate = estimate(calc);
      if (onCalcChange) onCalcChange(calc.estimate);

      const rows = [{ k: 'base', l: 'База: ' + PRICING.labels[calc.type], v: PRICING.base[calc.type] }];
      if (calc.employees > 0) rows.push({ k: 'emp', l: `Працівники × ${calc.employees}`, v: calc.employees * PRICING.perEmployee });
      if (calc.prro) rows.push({ k: 'prro', l: 'ПРРО', v: PRICING.prro });
      if (calc.vat) rows.push({ k: 'vat', l: 'ПДВ', v: PRICING.vat });
      if (calc.operations > PRICING.operations.threshold) rows.push({ k: 'ops', l: `Понад ${PRICING.operations.threshold} операцій`, v: PRICING.operations.surcharge });
      lines.innerHTML = rows.map((r) => `<li class="${prevKeys.has(r.k) ? '' : 'is-new'}"><span>${escapeHtml(r.l)}</span><b class="num">${fmt(r.v)}</b></li>`).join('');
      prevKeys = new Set(rows.map((r) => r.k));

      setSum(calc.estimate);
    }

    form.addEventListener('change', (e) => {
      if (e.target.name === 'clientType') calc.type = e.target.value;
      render();
    });
    form.addEventListener('input', (e) => { if (e.target === ops || e.target === emp) render(); });
    form.addEventListener('submit', (e) => e.preventDefault());
    stepBtns.forEach((b) => b.addEventListener('click', () => {
      emp.value = (parseInt(emp.value, 10) || 0) + parseInt(b.dataset.step, 10);
      render();
    }));

    // «Записатися з цим розрахунком» — переносимо вибір у форму
    $('#calc-apply').addEventListener('click', () => {
      calcSelection = { ...calc };
      const sel = $('#f-type');
      if (sel) sel.value = calc.type;
      $('#form-calc-text').textContent = calcSummary(calcSelection);
      $('#form-calc').hidden = false;
      scrollToEl($('#kontakty'), $('#f-name'));
    });
    $('#form-calc-clear')?.addEventListener('click', () => {
      calcSelection = null;
      $('#form-calc').hidden = true;
      $('#f-name').focus();
    });

    render();
  }

  /* ---------- 5. Форма заявки ---------- */
  function initForm() {
    const form = $('#lead-form');
    if (!form) return;
    const btn = $('#f-submit');
    const status = $('#form-status');
    const success = $('#form-success');
    const name = $('#f-name');
    const phone = $('#f-phone');
    const consent = $('#f-consent');

    // Номер у форматі +380 XX XXX XX XX
    const digitsOf = (v) => {
      let d = v.replace(/\D/g, '');
      if (d.startsWith('0')) d = '38' + d;
      if (d.startsWith('80')) d = '3' + d;
      return d.slice(0, 12);
    };
    const formatPhone = (d) => {
      if (!d) return '';
      const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
      return '+' + p.join(' ');
    };
    phone.addEventListener('input', () => {
      const atEnd = phone.selectionStart === phone.value.length;
      const d = digitsOf(phone.value);
      if (atEnd) phone.value = formatPhone(d);
      if (phone.getAttribute('aria-invalid') === 'true') validate(phone);
    });
    phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+380 '; });
    phone.addEventListener('blur', () => { if (phone.value.trim() === '+380') phone.value = ''; });
    name.addEventListener('input', () => { if (name.getAttribute('aria-invalid') === 'true') validate(name); });
    consent.addEventListener('change', () => validate(consent));

    function setError(input, msg) {
      const err = document.getElementById(input.getAttribute('aria-describedby'));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) { err.textContent = msg || ''; err.hidden = !msg; }
      return !msg;
    }
    function validate(input) {
      if (input === name) {
        const v = name.value.trim();
        return setError(name, v.length < 2 ? 'Напишіть, як до вас звертатися' : '');
      }
      if (input === phone) {
        const d = digitsOf(phone.value);
        if (!d) return setError(phone, 'Вкажіть номер телефону');
        return setError(phone, /^380\d{9}$/.test(d) ? '' : 'Перевірте номер: потрібно 12 цифр, наприклад +380 67 123 45 67');
      }
      if (input === consent) {
        return setError(consent, consent.checked ? '' : 'Без згоди ми не зможемо вам передзвонити');
      }
      return true;
    }
    name.addEventListener('blur', () => { if (name.value) validate(name); });
    phone.addEventListener('blur', () => { if (phone.value) validate(phone); });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = '';
      status.classList.remove('is-error');
      const ok = [name, phone, consent].map(validate);
      if (ok.includes(false)) {
        const first = [name, phone, consent][ok.indexOf(false)];
        first.focus();
        status.textContent = 'Перевірте поля, позначені червоним.';
        status.classList.add('is-error');
        return;
      }
      // Антиспам-пастка
      if (form.website.value) { showSuccess(); return; }

      const fd = new FormData(form);
      const sel = calcSelection;
      // JSON для CRM
      const payload = {
        name: name.value.trim(),
        phone: '+' + digitsOf(phone.value),
        contactVia: fd.get('contactVia') || 'phone',
        clientType: fd.get('clientType') || (sel ? sel.type : null),
        employees: sel ? sel.employees : null,
        prro: sel ? sel.prro : null,
        vat: sel ? sel.vat : null,
        operations: sel ? sel.operations : null,
        estimate: sel ? sel.estimate : null,
        message: (fd.get('message') || '').toString().trim(),
        consent: true,
        source: 'website',
        createdAt: new Date().toISOString(),
      };

      btn.classList.add('is-loading');
      btn.disabled = true;
      $('.btn__text', btn).textContent = 'Надсилаємо…';
      try {
        if (!CONFIG.endpoint) {
          // Демо-режим: показуємо, що пішло б у CRM
          console.info('[Демо] Заявка, яка піде на CONFIG.endpoint:', payload);
          await new Promise((r) => setTimeout(r, 700));
        } else {
          const res = await fetch(CONFIG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        }
        await showSuccess(payload.name);
      } catch (err) {
        console.error(err);
        status.innerHTML = `Не вдалося надіслати. Спробуйте ще раз або зателефонуйте: <a href="tel:${CONFIG.phone}">${escapeHtml(CONFIG.phoneDisplay)}</a>`;
        status.classList.add('is-error');
      } finally {
        btn.classList.remove('is-loading');
        btn.disabled = false;
        $('.btn__text', btn).textContent = 'Надіслати заявку';
      }
    });

    async function showSuccess(who) {
      // Печатка «ставить відбиток», якщо її видно на екрані
      if (!reduceMotion) await pressStamp();
      form.hidden = true;
      success.hidden = false;
      $('#form-success-text').textContent = `Дякуємо${who ? ', ' + who : ''}! Ми зв'яжемося з вами у вибраний спосіб.`;
      success.focus({ preventScroll: true });
      if (hasGsap() && !reduceMotion) {
        gsap.fromTo('.impress', { scale: 1.25, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: 'power3.out' });
        gsap.fromTo('.form-success > :not(.impress)', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.15, ease: 'power2.out' });
      }
    }
    $('#form-again').addEventListener('click', () => {
      form.reset();
      calcSelection = null;
      $('#form-calc').hidden = true;
      success.hidden = true;
      form.hidden = false;
      name.focus();
    });
  }

  /* ---------- 6. Карта — тільки після кліку ---------- */
  function initMap() {
    const btn = $('#map-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.mapQuery) + '&output=embed';
      iframe.title = 'Карта: офіс «Консалт Дт Кт» в Ужгороді';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      btn.replaceWith(iframe);
      $('.map__note')?.remove();
    });
  }

  /* ---------- 7. Hero-відео «Баланс» ----------
     Грає лише коли hero видно. При «зменшеному русі» — тільки постер (відео навіть не вантажиться). */
  function initHeroVideo() {
    const v = $('[data-hero-video]');
    if (!v) return;
    v.muted = true; // для автозапуску в iOS/Chrome
    // Повільний мобільний інтернет або «економія трафіку» — відео (≈2 МБ) не вантажимо, лишається постер
    const net = navigator.connection;
    const slowNet = !!net && (net.saveData || /(^|-)2g$|^3g$/.test(net.effectiveType || ''));
    if (reduceMotion || slowNet || !('IntersectionObserver' in window)) { v.removeAttribute('autoplay'); v.preload = 'none'; return; }
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) {
        if (v.preload !== 'auto') v.preload = 'auto';
        const p = v.play();
        if (p && p.catch) p.catch(() => { /* браузер заборонив автозапуск — лишається постер */ });
      } else v.pause();
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.15 }).observe(v);
    document.addEventListener('visibilitychange', sync);
  }

  /* ---------- 7b. Нижня панель на телефоні ----------
     Ховається, коли на екрані заголовок або кнопки hero, підсумок калькулятора, форма заявки чи футер.
     У розділі «Ціни» показує поточну суму, а кнопка переносить розрахунок у форму. */
  function initMobileBar() {
    const bar = $('#mbar');
    if (!bar || !('IntersectionObserver' in window)) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const cta = $('.mbar__cta', bar);
    const ctaText = $('.mbar__cta-text', bar);
    const sumEl = $('#mbar-sum');
    $('.mbar__call', bar).href = 'tel:' + CONFIG.phone;
    sumEl.textContent = fmt(calc.estimate);
    onCalcChange = (v) => { sumEl.textContent = fmt(v); };

    const seen = { hero: new Set(), calc: new Set(), summary: new Set(), end: new Set() };
    const update = () => {
      const inCalc = seen.calc.size > 0;
      const show = mq.matches && !seen.hero.size && !seen.summary.size && !seen.end.size;
      bar.classList.toggle('is-shown', show);
      bar.classList.toggle('is-calc', inCalc);
      ctaText.textContent = inCalc ? 'Записатися' : 'Консультація';
    };
    const watch = (key, sel, rootMargin) => {
      const els = $$(sel);
      if (!els.length) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen[key].add(e.target) : seen[key].delete(e.target)));
        update();
      }, { rootMargin });
      els.forEach((el) => io.observe(el));
    };
    watch('hero', '.hero__title, .hero__actions', '0px');
    watch('calc', '#tsiny', '-35% 0px -35% 0px');
    watch('summary', '.summary__total, #calc-apply', '0px');
    watch('end', '#kontakty, .footer', '0px 0px -20% 0px');
    mq.addEventListener('change', update);

    cta.addEventListener('click', (e) => {
      if (!bar.classList.contains('is-calc')) return; // звичайний якір #kontakty
      e.preventDefault();
      e.stopPropagation();
      $('#calc-apply')?.click();
    });
    bar.hidden = false;
    update();
  }


  /* ---------- 7c. Рідке скло ----------
     Карта зміщення для feDisplacementMap: червоний канал — зсув по X, зелений — по Y (128 = без зсуву).
     Біля краю фон «затягується» всередину (сильніше по краях, як у товстому склі), mag — рівномірне збільшення. */
  function glassMap(id, w, h, r, edge, bezel, mag) {
    const fe = document.querySelector(`#${id} feImage`);
    const dm = document.querySelector(`#${id} feDisplacementMap`);
    if (!fe || !dm || w < 2 || h < 2) return;
    w = Math.round(w); h = Math.round(h); r = Math.min(r, w / 2, h / 2);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(w, h); const d = img.data;
    const hx = w / 2, hy = h / 2, ix = hx - r, iy = hy - r;
    const S = Math.ceil(2 * (edge + mag * Math.max(hx, hy)) + 2); // масштаб зсуву
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - hx, py = y + 0.5 - hy, ax = Math.abs(px), ay = Math.abs(py);
        let de, nx, ny; // відстань до краю і нормаль усередину
        if (ax > ix && ay > iy) {
          const cx = ax - ix, cy = ay - iy, l = Math.hypot(cx, cy) || 1;
          de = r - l; nx = -Math.sign(px) * cx / l; ny = -Math.sign(py) * cy / l;
        } else if (hx - ax < hy - ay) { de = hx - ax; nx = -Math.sign(px); ny = 0; }
        else { de = hy - ay; nx = 0; ny = -Math.sign(py); }
        let ox = 0, oy = 0;
        if (de > 0) {
          const t = Math.max(0, 1 - de / bezel), m = edge * t * t * (3 - 2 * t); // плавний (smoothstep) наростання до краю
          ox = nx * m - px * mag; oy = ny * m - py * mag;
        }
        const i = (y * w + x) * 4;
        d[i] = Math.max(0, Math.min(255, Math.round((ox / S + 0.5) * 255)));
        d[i + 1] = Math.max(0, Math.min(255, Math.round((oy / S + 0.5) * 255)));
        d[i + 2] = 128; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    fe.setAttribute('href', cv.toDataURL());
    fe.setAttribute('x', 0); fe.setAttribute('y', 0);
    fe.setAttribute('width', w); fe.setAttribute('height', h);
    dm.setAttribute('scale', S);
  }
  function initGlass() {
    if (!canRefract) return;
    glassMap('lg-loupe', 160, 160, 80, 11, 38, 1 - 1 / 1.15); // лупа: збільшення 1.15× + заломлення по краю
    root.classList.add('lg-refract');
  }

  /* ---------- 7d. Шапка-«пігулка» + плаваюча кнопка ----------
     Над hero шапка прозора. Після hero (десктоп) або після перших пікселів скролу (телефон) —
     стискається в скляну «пігулку». Перехід — FLIP: логотип і меню їдуть на нові місця через transform.
     Плаваюча кнопка з'являється після hero і ховається біля форми заявки й футера. */
  function initHeaderPill() {
    const header = $('#header');
    const inner = $('.header__inner', header);
    const hero = $('.hero');
    const fcta = $('.fcta');
    if (!header || !inner || !hero || !hasIO) return;
    const parts = [$('.logo', inner), $('.nav', inner), $('.header__actions', inner)].filter(Boolean);
    const mqDesk = window.matchMedia('(min-width: 1024px)');
    const state = { pastHero: false, scrolled: window.scrollY > 24, near: false, pill: false };
    let mapKey = '';

    const pillMap = () => {
      if (!canRefract || !state.pill) return;
      const w = inner.offsetWidth, h = inner.offsetHeight, key = w + 'x' + h;
      if (key !== mapKey) { mapKey = key; glassMap('lg-pill', w, h, h / 2, 12, 18, 0); }
    };
    const apply = () => {
      const want = (mqDesk.matches ? state.pastHero : state.scrolled) && !root.classList.contains('menu-open');
      if (want !== state.pill) {
        state.pill = want;
        const animate = !reduceMotion && mqDesk.matches && typeof inner.animate === 'function';
        const first = animate ? parts.map((el) => el.getBoundingClientRect()) : null;
        header.classList.toggle('is-pill', want);
        pillMap();
        if (animate) {
          parts.forEach((el, i) => {
            const last = el.getBoundingClientRect();
            const dx = first[i].left - last.left, dy = first[i].top - last.top;
            if (Math.abs(dx) + Math.abs(dy) > 0.5) {
              el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2, .7, .2, 1)' });
            }
          });
        }
      }
      if (fcta) fcta.classList.toggle('is-shown', state.pastHero && !state.near);
    };
    syncHeader = apply;

    // Після hero: його низ піднявся вище 72% висоти екрана (текст hero до того вже згас)
    new IntersectionObserver(([e]) => {
      state.pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      apply();
    }, { rootMargin: '-72% 0px 0px 0px' }).observe(hero); // смуга — нижні 28% екрана
    // Телефон: «пігулка» одразу після перших пікселів скролу
    window.addEventListener('scroll', () => {
      const sc = window.scrollY > 24;
      if (sc !== state.scrolled) { state.scrolled = sc; apply(); }
    }, { passive: true });
    // Над темним футером — темна «пігулка»
    const footer = $('.footer');
    if (footer) new IntersectionObserver(([e]) => header.classList.toggle('is-dark', e.isIntersecting), { rootMargin: '0px 0px -91% 0px' }).observe(footer);
    // Плаваюча кнопка ховається біля форми заявки і футера
    if (fcta) {
      fcta.hidden = false;
      const near = new Set();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
        state.near = near.size > 0; apply();
      }, { rootMargin: '0px 0px -12% 0px' });
      $$('#kontakty, .footer').forEach((el) => io.observe(el));
      if (canRefract) {
        const fm = () => glassMap('lg-cta', fcta.offsetWidth, fcta.offsetHeight, fcta.offsetHeight / 2, 12, 18, 0);
        fm(); document.fonts?.ready.then(fm);
      }
    }
    mqDesk.addEventListener('change', apply);
    if ('ResizeObserver' in window && canRefract) new ResizeObserver(pillMap).observe(inner);
    apply();
  }

  /* ---------- 7e. «Лупа бухгалтера» в hero ----------
     Скляне коло ~160 px їде за курсором з інерцією і збільшує відео під собою.
     Лише десктоп з мишею; ховається над текстом і кнопками та поза hero; поза екраном — нічого не рахує. */
  function initLoupe() {
    if (reduceMotion || !finePointer || !hasIO || !window.matchMedia('(min-width: 1024px)').matches) return;
    const hero = $('.hero');
    if (!hero || !$('[data-hero-video]')) return;
    const lp = document.createElement('div');
    lp.className = 'loupe'; lp.setAttribute('aria-hidden', 'true');
    hero.append(lp);
    const R = 80;
    let tx = 0, ty = 0, x = 0, y = 0, cx = 0, cy = 0, raf = 0, on = false, inView = true, has = false;
    const frame = () => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      lp.style.transform = `translate3d(${(x - R).toFixed(1)}px, ${(y - R).toFixed(1)}px, 0)`;
      raf = (inView && Math.abs(tx - x) + Math.abs(ty - y) > 0.2) ? requestAnimationFrame(frame) : 0;
    };
    const target = () => {
      const r = hero.getBoundingClientRect();
      tx = cx - r.left; ty = cy - r.top;
      if (!has) { x = tx; y = ty; has = true; }
      if (!raf && inView) raf = requestAnimationFrame(frame);
    };
    const show = (v) => {
      v = v && inView;
      if (v === on) return;
      on = v; lp.classList.toggle('is-on', v);
      if (!v) has = false;
    };
    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      cx = e.clientX; cy = e.clientY;
      const overText = !!e.target.closest('.hero__text > *, a, button');
      if (!on && !overText) { has = false; }
      target();
      show(!overText);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => show(false));
    // Скрол при нерухомій миші: лупа лишається під курсором
    window.addEventListener('scroll', () => { if (on) target(); }, { passive: true });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (!inView) show(false); }, { threshold: 0.05 }).observe(hero);
  }

  /* ---------- 7f. Відблиск за курсором на кнопках (лише transform світлої плями) ---------- */
  function initGlare() {
    if (reduceMotion || !finePointer) return;
    let raf = 0, btn = null, ex = 0, ey = 0;
    const put = () => {
      raf = 0;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', (ex - r.left).toFixed(0) + 'px');
      btn.style.setProperty('--my', (ey - r.top).toFixed(0) + 'px');
    };
    document.addEventListener('pointermove', (e) => {
      btn = e.target.closest && e.target.closest('.btn');
      if (!btn) return;
      ex = e.clientX; ey = e.clientY;
      if (!raf) raf = requestAnimationFrame(put);
    }, { passive: true });
  }

  /* ---------- 7g. Послуги: картки складаються в стос (десктоп) ----------
     Картки — position: sticky з наростаючим top. Наступна наїжджає на попередню, а та
     трохи зменшується (до .96) і темнішає. Рахуємо лише поки секцію видно; лише transform/opacity. */
  let stackOn = false;
  function initStack() {
    const list = $('.bento');
    if (!list || reduceMotion || !hasIO) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const cards = $$('.cell', list);
    const n = cards.length;
    const shades = cards.map((c, i) => {
      c.style.setProperty('--i', i);
      const idx = document.createElement('span');
      idx.className = 'cell__idx num'; idx.setAttribute('aria-hidden', 'true');
      idx.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      const sh = document.createElement('span');
      sh.className = 'cell__shade'; sh.setAttribute('aria-hidden', 'true');
      c.append(idx, sh);
      return sh;
    });
    let tops = [], raf = 0, visible = false;
    const last = cards.map(() => -1); // пишемо в DOM лише те, що змінилось
    const measure = () => { tops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0); };
    const frame = () => {
      raf = 0;
      if (!stackOn) return;
      const vh = window.innerHeight;
      const ys = cards.map((c) => c.getBoundingClientRect().top); // спершу все читаємо…
      for (let i = 0; i < n - 1; i++) {                           // …потім пишемо
        const p = Math.round(Math.min(1, Math.max(0, (vh - ys[i + 1]) / (vh - tops[i + 1]))) * 400) / 400;
        if (p === last[i]) continue;
        last[i] = p;
        cards[i].style.transform = p > 0 ? `scale(${(1 - 0.04 * p).toFixed(4)})` : '';
        shades[i].style.opacity = p > 0 ? (0.07 * p).toFixed(3) : '';
      }
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(frame); };
    const set = () => {
      stackOn = mq.matches;
      root.classList.toggle('fx-stack', stackOn);
      last.fill(-1);
      if (!stackOn) { cards.forEach((c) => { c.style.transform = ''; }); shades.forEach((s) => { s.style.opacity = ''; }); }
      else { measure(); onScroll(); }
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; onScroll(); }).observe(list);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { if (stackOn) { measure(); onScroll(); } });
    mq.addEventListener('change', set);
    set();
  }

  /* Печатка біля форми: CSS-анімація натиску. Повертає Promise, коли печатка «піднялась». */
  function pressStamp() {
    const el = $('[data-stamp]');
    if (!el) return Promise.resolve();
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight || !r.width) return Promise.resolve(); // не видно — не чекаємо
    return new Promise((resolve) => {
      el.classList.remove('is-pressing');
      void el.offsetWidth; // перезапуск анімації
      el.classList.add('is-pressing');
      const done = () => {
        clearTimeout(t); el.removeEventListener('animationend', onEnd); resolve();
        setTimeout(() => el.classList.remove('is-pressing'), 800); // після того, як згасне відбиток
      };
      const onEnd = (e) => { if (e.animationName === 'stamp-press') done(); };
      const t = setTimeout(done, 1400);
      el.addEventListener('animationend', onEnd);
    });
  }

  /* ---------- 8. Анімації ---------- */
  // Шапки секцій: «• Послуги» + заголовок + опис (+ кнопка у FAQ)
  const HEADS = '.section-head, .faq__aside';
  function headParts(h) {
    const eyebrow = $('.eyebrow', h);
    const title = $('[data-split]', h);
    const rest = $$('.section-head__lead, .btn', h);
    return { eyebrow, title, rest, all: [eyebrow, title, ...rest].filter(Boolean) };
  }
  function initMotion() {
    if (!hasGsap() || !window.ScrollTrigger) {
      root.classList.add('no-anim');
      window.__dtktReady = true;
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (reduceMotion) { initGentleMotion(); return; }
    root.classList.add('fx');
    const hasSplit = typeof window.SplitText !== 'undefined';
    if (hasSplit) gsap.registerPlugin(SplitText);

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (finePointer && window.Lenis) {
      lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    const mm = gsap.matchMedia();
    mm.add({ desktop: '(min-width: 1024px)', mobile: '(max-width: 1023px)' }, (ctx) => {
      const { desktop } = ctx.conditions;
      const dist = desktop ? 1 : 0.6; // на мобільному рухи коротші

      // Hero: рядки заголовка — fade + slide
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero__line', { opacity: 0, y: 48 * dist }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.1)
        .fromTo('[data-hero-item]', { opacity: 0, y: 18 * dist }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 0.45)
        .fromTo('[data-hero-photo]', { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.2);

      // Шапки секцій (позначка «• Послуги», заголовок, опис, кнопка) — одним блоком, по черзі.
      // Ховаємо одразу, щоб нічого не «вискакувало», поки вантажаться шрифти.
      const heads = $$(HEADS);
      heads.forEach((h) => gsap.set(headParts(h).all, { opacity: 0 }));
      // На рядки ділимо лише після завантаження шрифтів, інакше рядки зламаються
      ctx.add('revealHeads', () => {
        heads.forEach((h) => {
          const { eyebrow, title, rest } = headParts(h);
          const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            scrollTrigger: { trigger: h, start: 'top 85%', once: true },
          });
          if (eyebrow) tl.fromTo(eyebrow, { opacity: 0, y: 12 * dist }, { opacity: 1, y: 0, duration: 0.6 }, 0);
          if (title && hasSplit && desktop) {
            const split = SplitText.create(title, { type: 'lines', mask: 'lines' });
            gsap.set(title, { opacity: 1 });
            tl.fromTo(split.lines, { yPercent: 100 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0.1)
              .eventCallback('onComplete', () => split.revert());
          } else if (title) {
            tl.fromTo(title, { opacity: 0, y: 24 * dist }, { opacity: 1, y: 0, duration: 0.8 }, 0.1);
          }
          if (rest.length) tl.fromTo(rest, { opacity: 0, y: 16 * dist }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.3);
        });
        ScrollTrigger.refresh();
      });
      Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 2000))])
        .then(() => ctx.revealHeads());

      // Картки, кроки — м'яко з'являються (картки «стосу» — ні: вони самі виїжджають знизу)
      const revealEls = $$('[data-reveal]').filter((el) => !(stackOn && el.closest('.bento')));
      gsap.set(revealEls, { opacity: 0, y: 24 * dist });
      ScrollTrigger.batch(revealEls, {
        start: 'top 90%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' }),
      });

      // Панелі калькулятора і заявки
      $$('.calc__panel, .lead, .contacts').forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 32 * dist, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          clearProps: 'transform,opacity',
        });
      });

      if (!desktop) return; // телефон і планшет — полегшено: без скрол-ефектів hero і без горизонтальних кроків

      // Hero при скролі: відео зменшується до .92 і стає карткою з заокругленими кутами (м'які краї гаснуть),
      // текст іде вгору й тьмяніє. Лише transform/opacity
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero__media', { scale: 0.92, ease: 'none', duration: 1 }, 0)
        .to('.hero__fade', { opacity: 0, ease: 'none', duration: 0.45 }, 0)
        .to('.hero__ring', { opacity: 1, ease: 'none', duration: 0.45 }, 0)
        .to('.hero__grid', { y: -70, opacity: 0, ease: 'none', duration: 0.34 }, 0);

      // «Чотири кроки»: горизонтальний скрол із закріпленням; активний крок підсвічується зеленим
      const steps = $('.steps');
      const list = $('.steps__list');
      const items = $$('.step', list);
      if (steps && list && items.length) {
        root.classList.add('fx-hsteps');
        const box = list.parentElement;
        const distX = () => {
          const cs = getComputedStyle(box);
          return Math.max(0, list.scrollWidth - (box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
        };
        let act = -1;
        const setActive = (i) => {
          if (i === act) return;
          act = i;
          items.forEach((el, k) => el.classList.toggle('is-active', k === i));
        };
        setActive(0);
        gsap.to(list, {
          x: () => -distX(), ease: 'none',
          scrollTrigger: {
            trigger: steps, start: 'top top', end: () => '+=' + Math.round(distX() * 1.3),
            pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1,
            onUpdate: (st) => setActive(Math.round(st.progress * (items.length - 1))),
          },
        });
        return () => {
          root.classList.remove('fx-hsteps');
          items.forEach((el) => el.classList.remove('is-active'));
        };
      }
    });

    // Тонка смужка прогресу читання (scaleX)
    gsap.fromTo('.progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

    // Футер: велике «Дт | Кт» виїжджає знизу
    gsap.from('.footer__giant span', {
      yPercent: 40, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.footer__giant', start: 'top 98%', once: true },
    });

    finishMotion();
  }

  /* «Зменшений рух» у системі (наприклад, у Windows вимкнені «Ефекти анімації»).
     Не вимикаємо все — лише прибираємо рух: без зсувів, масштабу, розбиття на рядки і плавного скролу.
     Лишається м'яке проявлення прозорістю, щоб сторінка не була «мертвою». */
  function initGentleMotion() {
    const fade = { opacity: 1, duration: 0.8, ease: 'power1.out' };
    gsap.timeline()
      .fromTo('.hero__line', { opacity: 0 }, Object.assign({}, fade, { stagger: 0.12 }), 0.1)
      .fromTo('[data-hero-item]', { opacity: 0 }, Object.assign({}, fade, { stagger: 0.08 }), 0.4)
      .fromTo('[data-hero-photo]', { opacity: 0 }, Object.assign({}, fade, { duration: 1.2 }), 0.2);

    $$(HEADS).forEach((h) => {
      const { all } = headParts(h);
      gsap.fromTo(all, { opacity: 0 }, Object.assign({}, fade, { stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 85%', once: true } }));
    });
    $$('.calc__panel, .lead, .contacts').forEach((el) => {
      gsap.fromTo(el, { opacity: 0 }, Object.assign({}, fade, { scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    });
    gsap.set('[data-reveal]', { opacity: 0 });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%', once: true,
      onEnter: (els) => gsap.to(els, Object.assign({}, fade, { stagger: 0.06, overwrite: true, clearProps: 'opacity' })),
    });
    finishMotion();
  }

  function finishMotion() {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    // FAQ змінює висоту сторінки
    document.addEventListener('toggle', () => ScrollTrigger.refresh(), true);
    window.__dtktReady = true;
  }

  /* ---------- Старт ---------- */
  function start() {
    applyConfig();
    initGlass();
    initHeader();
    initAnchors();
    initLogos();
    initCalc();
    initForm();
    initMap();
    initStack();
    initMotion();
    initHeroVideo();
    initMobileBar();
    initHeaderPill();
    initLoupe();
    initGlare();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
