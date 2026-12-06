/* =========================================================
   Консалт Дт Кт — скрипт сторінки
   Усі контакти й адреса відправки форми — тут, у CONFIG.
   Порожнє значення = на сайті показується «уточнюється».
   ========================================================= */

const CONFIG = {
  // Куди надсилати заявку (POST, JSON). Порожньо = демо-режим.
  // Для Telegram-бота: URL посередника (Cloudflare Worker / Google Apps Script),
  // який отримує JSON і пересилає його в бот. Токен бота сюди НЕ вписувати.
  endpoint: '',

  phone: '',      // як показувати: '+380 67 123 45 67'
  telegram: '',   // ім'я користувача без @: 'konsalt_dtkt'
  viber: '',      // номер: '+380671234567'
  whatsapp: '',   // номер: '+380671234567'
  email: '',      // 'hello@example.com'
  address: '',    // 'м. Ужгород, вул. …'
  hours: '',      // 'Пн–Пт, 9:00–18:00'
};

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const digits = (s) => String(s || '').replace(/\D/g, '');

  /* ---------- Контакти з CONFIG ---------- */
  const contactHref = {
    phone: (v) => `tel:+${digits(v)}`,
    telegram: (v) => `https://t.me/${String(v).replace(/^@/, '').trim()}`,
    viber: (v) => `viber://chat?number=${encodeURIComponent('+' + digits(v))}`,
    whatsapp: (v) => `https://wa.me/${digits(v)}`,
    email: (v) => `mailto:${v}`,
  };
  const contactShown = {
    telegram: (v) => '@' + String(v).replace(/^@/, '').trim(),
  };
  const isExternal = (key) => key === 'telegram' || key === 'whatsapp';

  function shown(key, value) {
    return (contactShown[key] || String)(value);
  }

  function renderContacts() {
    // Великі рядки в блоці «Або напишіть одразу»
    $$('[data-contact]').forEach((li) => {
      const key = li.dataset.contact;
      const value = CONFIG[key];
      if (!value || !contactHref[key]) return;

      const row = $('.contact-row', li);
      const link = document.createElement('a');
      link.className = 'contact-row';
      link.href = contactHref[key](value);
      if (isExternal(key)) { link.target = '_blank'; link.rel = 'noopener'; }
      link.innerHTML = row.innerHTML;
      $('.contact-row__value', link).textContent = shown(key, value);
      link.insertAdjacentHTML('beforeend',
        '<svg class="icon contact-row__go" aria-hidden="true"><use href="#i-arrow"/></svg>');
      row.replaceWith(link);
    });

    // Посилання в футері
    $$('[data-contact-inline]').forEach((el) => {
      const key = el.dataset.contactInline;
      const value = CONFIG[key];
      if (!value || !contactHref[key]) return;
      const a = document.createElement('a');
      a.href = contactHref[key](value);
      if (isExternal(key)) { a.target = '_blank'; a.rel = 'noopener'; }
      a.textContent = shown(key, value);
      el.replaceChildren(a);
    });

    // Звичайний текст (адреса, графік)
    $$('[data-contact-text]').forEach((el) => {
      const value = CONFIG[el.dataset.contactText];
      if (value) el.textContent = value;
    });
  }

  /* ---------- Шапка: лінія під час скролу ---------- */
  function initHeader() {
    const header = $('[data-header]');
    if (!header) return;
    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Мобільне меню ---------- */
  function initMenu() {
    const toggle = $('[data-menu-toggle]');
    const menu = $('[data-menu]');
    const header = $('[data-header]');
    const label = $('[data-menu-label]');
    if (!toggle || !menu) return;

    const focusables = () => [toggle, ...$$('a[href], button:not([disabled])', menu)];

    function setOpen(open, { returnFocus = true } = {}) {
      toggle.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Закрити меню' : 'Відкрити меню';
      menu.hidden = !open;
      header.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
      if (open) {
        const first = $('a', menu);
        if (first) first.focus();
      } else if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', () => setOpen(menu.hidden));

    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false, { returnFocus: false });
    });

    document.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'Tab') {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => {
      if (mq.matches && !menu.hidden) setOpen(false, { returnFocus: false });
    });
  }

  /* ---------- Активний пункт навігації ---------- */
  function initActiveNav() {
    const links = $$('[data-nav]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);

    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      // Активний — перший видимий розділ у порядку документа
      const current = sections.find((s) => visible.has(s));
      links.forEach((a) => {
        if (current && a === byId.get(current.id)) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Форма заявки ---------- */
  const MESSAGES = {
    nameEmpty: 'Вкажіть ім’я — так ми знатимемо, як до вас звертатися.',
    nameShort: 'Ім’я закоротке — напишіть хоча б дві літери.',
    phoneEmpty: 'Вкажіть номер телефону, щоб ми могли зв’язатися.',
    phoneBad: 'Схоже, в номері бракує цифр. Приклад: 067 123 45 67 або +380 67 123 45 67.',
    whoEmpty: 'Оберіть варіант: ФОП, ТОВ чи ще не зареєстровані.',
  };

  function normalizePhone(raw) {
    let d = digits(raw);
    if (d.length === 10 && d.startsWith('0')) d = '38' + d;      // 0XX XXX XX XX
    if (d.length === 9) d = '380' + d;                             // XX XXX XX XX
    return d;
  }
  function phoneValid(raw) {
    const d = normalizePhone(raw);
    if (d.startsWith('380')) return d.length === 12;
    return d.length >= 10 && d.length <= 15;                      // іноземні номери
  }

  const validators = {
    name(form) {
      const v = form.elements.name.value.trim();
      if (!v) return MESSAGES.nameEmpty;
      if (v.length < 2) return MESSAGES.nameShort;
      return '';
    },
    phone(form) {
      const v = form.elements.phone.value.trim();
      if (!v) return MESSAGES.phoneEmpty;
      if (!phoneValid(v)) return MESSAGES.phoneBad;
      return '';
    },
    who(form) {
      return form.elements.who.value ? '' : MESSAGES.whoEmpty;
    },
  };

  const LABELS = { name: 'Ім’я', phone: 'Телефон', who: 'Хто ви' };

  function initForm() {
    const form = $('[data-form]');
    if (!form) return;

    const card = form.parentElement;
    const success = $('[data-success]', card);
    const summary = $('[data-summary]', form);
    const summaryList = $('[data-summary-list]', form);
    const status = $('[data-status]', form);
    const submit = $('[data-submit]', form);
    const submitLabel = $('[data-submit-label]', form);
    const counter = $('[data-counter]', form);
    const message = form.elements.message;
    let sending = false;

    const fieldEl = (key) => $(`[data-field="${key}"]`, form);
    const firstControl = (key) => (key === 'who' ? form.querySelector('input[name="who"]') : form.elements[key]);

    function setError(key, text) {
      const field = fieldEl(key);
      const err = $('.field__error', field);
      const invalid = Boolean(text);
      field.classList.toggle('is-invalid', invalid);
      err.textContent = text;
      err.hidden = !invalid;
      if (key === 'who') {
        $$('input[name="who"]', form).forEach((r) => r.setAttribute('aria-invalid', String(invalid)));
      } else {
        form.elements[key].setAttribute('aria-invalid', String(invalid));
      }
      return invalid;
    }

    const validate = (key) => setError(key, validators[key](form));

    // Перевірка після виходу з поля (тільки якщо щось уже введено);
    // якщо поле вже з помилкою — перевіряємо на кожне введення, щоб помилка зникла одразу.
    ['name', 'phone'].forEach((key) => {
      const input = form.elements[key];
      input.addEventListener('blur', () => {
        if (input.value.trim()) validate(key);
      });
      input.addEventListener('input', () => {
        if (fieldEl(key).classList.contains('is-invalid')) validate(key);
      });
    });
    $$('input[name="who"]', form).forEach((r) => r.addEventListener('change', () => validate('who')));

    // Лічильник символів
    const updateCounter = () => {
      const n = message.value.length;
      const max = Number(message.getAttribute('maxlength')) || 500;
      counter.textContent = `${n} / ${max}`;
      counter.classList.toggle('is-near', n >= max - 50);
    };
    message.addEventListener('input', updateCounter);
    updateCounter();

    function showSummary(keys) {
      summaryList.replaceChildren(...keys.map((key) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const id = firstControl(key).id || `f-${key}`;
        a.href = `#${id}`;
        a.textContent = `${LABELS[key]}: ${validators[key](form)}`;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          firstControl(key).focus();
        });
        li.append(a);
        return li;
      }));
      summary.hidden = false;
      summary.focus();
    }

    function setSending(on) {
      sending = on;
      submit.classList.toggle('is-loading', on);
      submit.disabled = on;
      submit.setAttribute('aria-busy', String(on));
      submitLabel.textContent = on ? 'Надсилаємо…' : 'Надіслати заявку';
    }

    function showNetworkError() {
      status.innerHTML = '';
      const p1 = document.createElement('p');
      p1.innerHTML = '<strong>Не вдалося надіслати заявку.</strong> Ваші дані збережено у формі — спробуйте ще раз.';
      const p2 = document.createElement('p');
      const hasMessenger = CONFIG.telegram || CONFIG.viber || CONFIG.whatsapp || CONFIG.phone;
      p2.textContent = hasMessenger
        ? 'Якщо не виходить — напишіть нам у месенджер або зателефонуйте (контакти поруч).'
        : 'Якщо не виходить — спробуйте трохи пізніше.';
      status.append(p1, p2);
    }

    function showSuccess(payload, demo) {
      form.hidden = true;
      success.hidden = false;
      const name = payload.name.split(/\s+/)[0];
      $('[data-success-title]', success).textContent = `Дякуємо, ${name}! Заявку прийнято`;
      const via = {
        'Дзвінок': 'зателефонуємо',
        'Telegram': 'напишемо в Telegram',
        'Viber': 'напишемо у Viber',
        'WhatsApp': 'напишемо у WhatsApp',
      }[payload.via] || 'зв’яжемося з вами';
      $('[data-success-text]', success).textContent =
        `Ми ${via} за номером ${payload.phone}, щоб домовитися про безкоштовну консультацію.`;
      $('[data-demo-note]', success).hidden = !demo;
      $('[data-success-title]', success).focus();
    }

    async function send(payload) {
      if (!CONFIG.endpoint) {
        // Демо-режим: імітуємо мережу
        console.info('[Консалт Дт Кт] Демо-режим, заявка не надіслана:', payload);
        await new Promise((r) => setTimeout(r, 900));
        return { demo: true };
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      try {
        const res = await fetch(CONFIG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return { demo: false };
      } finally {
        clearTimeout(timer);
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;
      status.innerHTML = '';

      const failed = Object.keys(validators).filter((key) => validate(key));
      if (failed.length) {
        showSummary(failed);
        return;
      }
      summary.hidden = true;

      const payload = {
        name: form.elements.name.value.trim(),
        phone: form.elements.phone.value.trim(),
        phoneNormalized: '+' + normalizePhone(form.elements.phone.value),
        who: form.elements.who.value,
        via: form.elements.via.value,
        message: message.value.trim(),
        page: location.href,
        sentAt: new Date().toISOString(),
      };

      // Бот заповнив приховане поле — вдаємо успіх, нічого не надсилаємо
      if (form.elements.company.value) {
        showSuccess(payload, false);
        return;
      }

      setSending(true);
      try {
        const { demo } = await send(payload);
        showSuccess(payload, demo);
      } catch (err) {
        console.error('[Консалт Дт Кт] Помилка відправки:', err);
        showNetworkError();
      } finally {
        setSending(false);
      }
    });

    $('[data-reset]', success).addEventListener('click', () => {
      form.reset();
      updateCounter();
      ['name', 'phone', 'who'].forEach((key) => setError(key, ''));
      summary.hidden = true;
      status.innerHTML = '';
      success.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }

  /* ---------- Рік у футері ---------- */
  function initYear() {
    const y = String(new Date().getFullYear());
    $$('[data-year]').forEach((el) => { el.textContent = y; });
  }

  renderContacts();
  initHeader();
  initMenu();
  initActiveNav();
  initForm();
  initYear();
})();
