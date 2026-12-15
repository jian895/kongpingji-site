'use strict';

function setupNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.menu-toggle');
  const links = [...header.querySelectorAll('nav a, .nav-contact')];
  const sections = links.map(link => document.querySelector(link.hash));
  const mobile = matchMedia('(max-width: 900px)');

  function setOpen(open) {
    if (open === header.classList.contains('menu-open')) return;
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    if (open) links[0].focus({ preventScroll: true });
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener?.('change', () => setOpen(false));

  let active = 0;
  function updateNavigation() {
    header.classList.toggle('scrolled', scrollY > 16);
    const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let next = sections.length - 1;
    while (!atBottom && next > 0 && sections[next].getBoundingClientRect().top > innerHeight * 0.34) {
      next--;
    }
    if (next === active) return;
    links[active].removeAttribute('aria-current');
    links[next].setAttribute('aria-current', 'location');
    active = next;
  }

  function openInstantChannel() {
    if (location.hash === '#instant') document.querySelector('#instant').open = true;
  }
  openInstantChannel();
  window.addEventListener('hashchange', openInstantChannel);
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
}

function setupCarousel() {
  const hero = document.querySelector('.hero');
  const slides = [...hero.querySelectorAll('.slide')];
  const controls = hero.querySelector('.slider-controls');
  const counter = controls.querySelector('#current');
  const track = controls.querySelector('.track');
  let index = 0;

  function step(direction) {
    const previous = slides[index];
    const moveFocus = previous.contains(document.activeElement);
    index = (index + direction + slides.length) % slides.length;
    previous.classList.remove('is-current');
    previous.inert = true;
    slides[index].classList.add('is-current');
    slides[index].inert = false;
    counter.textContent = String(index + 1).padStart(2, '0');
    track.style.setProperty('--index', index);
    if (moveFocus) slides[index].querySelector('.action').focus({ preventScroll: true });
  }

  controls.hidden = false;
  controls.querySelector('.prev').addEventListener('click', () => step(-1));
  controls.querySelector('.next').addEventListener('click', () => step(1));
  hero.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  let start;
  hero.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
}

function setupBrandFilters() {
  const filters = document.querySelector('.filters');
  const buttons = filters.querySelectorAll('button');
  const brands = document.querySelectorAll('.brand-grid [data-type]');
  const inquiry = document.querySelector('.brand-inquiry');
  const count = document.querySelector('#brands-title sup');
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    const type = button.dataset.filter;
    inquiry.hidden = type === 'all';
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let total = 0;
    brands.forEach(brand => {
      brand.hidden = type !== 'all' && brand.dataset.type !== type;
      if (!brand.hidden) total++;
    });
    count.textContent = total;
  }));
}

async function copyNumber(number) {
  try {
    await navigator.clipboard.writeText(number);
    return true;
  } catch {
    // Embedded browsers may only support copying a selected field.
    const field = document.createElement('textarea');
    field.value = number;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    const focused = document.activeElement;
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      focused.focus({ preventScroll: true });
    }
  }
}

function setupContact() {
  const button = document.querySelector('.copy-button');
  const label = button.querySelector('span');
  const original = label.textContent;
  const number = document.querySelector('.phone-group a').href.slice(4);
  let timer;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const copied = await copyNumber(number);
    label.textContent = copied ? '已复制' : '请手动复制';
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = original; }, 2500);
  });
}

setupNavigation();
setupCarousel();
setupBrandFilters();
setupContact();
