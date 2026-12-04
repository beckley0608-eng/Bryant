{
  // Scroll reveal (no scroll listeners). Falls back to visible if unsupported.
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach((el) => revealer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Recent work scroller: buttons and arrow keys.
  const scroller = document.getElementById('scroller');
  if (scroller) {
    const step = (dir) => {
      const card = scroller.querySelector('a');
      const width = card ? card.getBoundingClientRect().width + 20 : 400;
      scroller.scrollBy({ left: dir * width, behavior: 'smooth' });
    };
    document.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => step(Number(b.dataset.dir))));
    scroller.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  // Quote form: inline validation, then a success state.
  const form = document.getElementById('quote');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      let ok = true;
      [['name', (v) => v.trim().length > 0], ['email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)]].forEach(([id, test]) => {
        const input = document.getElementById(id);
        const valid = test(input.value);
        input.closest('.field').classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (ok) form.classList.add('sent');
    });
  }

  // Mobile menu.
  const header = document.querySelector('header');
  const menuBtn = document.querySelector('.menu-btn');
  if (header && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open ? '<i class="ph ph-x"></i>' : '<i class="ph ph-list"></i>';
    });
    header.querySelectorAll('.mobile-menu a').forEach((a) => a.addEventListener('click', () => {
      header.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.innerHTML = '<i class="ph ph-list"></i>';
    }));
  }

  // Before / after slider.
  document.querySelectorAll('.ba').forEach((ba) => {
    const range = ba.querySelector('input[type=range]');
    const set = () => ba.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', set);
    set();
  });

  // Booking dialog for every "Book a free call" button.
  const booker = document.getElementById('booker');
  if (booker && typeof booker.showModal === 'function') {
    const daysEl = booker.querySelector('.days');
    const timesEl = booker.querySelector('.times');
    const hint = booker.querySelector('.hint');
    const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const slots = ['9:00 am', '10:30 am', '12:00 pm', '1:30 pm', '3:00 pm', '4:30 pm'];
    let day = null, time = null;

    const days = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    while (days.length < 10) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
    }
    daysEl.innerHTML = days.map((x, i) =>
      '<button type="button" class="day" aria-pressed="false" data-i="' + i + '"><small>' + names[x.getDay()] + '</small><b>' + x.getDate() + '</b><small>' + months[x.getMonth()] + '</small></button>'
    ).join('');
    timesEl.innerHTML = slots.map((t) => '<button type="button" class="time" aria-pressed="false">' + t + '</button>').join('');

    const pick = (list, btn) => list.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const dayBtns = [...daysEl.querySelectorAll('.day')];
    const timeBtns = [...timesEl.querySelectorAll('.time')];
    dayBtns.forEach((b) => b.addEventListener('click', () => { pick(dayBtns, b); day = days[Number(b.dataset.i)]; hint.textContent = ''; hint.classList.remove('bad'); }));
    timeBtns.forEach((b) => b.addEventListener('click', () => { pick(timeBtns, b); time = b.textContent; hint.textContent = ''; hint.classList.remove('bad'); }));

    const open = (e) => {
      e.preventDefault();
      booker.classList.remove('done');
      booker.showModal();
    };
    document.querySelectorAll('[data-book]').forEach((a) => a.addEventListener('click', open));
    booker.querySelector('.bk-close').addEventListener('click', () => booker.close());
    booker.querySelector('.bk-done .btn').addEventListener('click', () => booker.close());
    booker.addEventListener('click', (e) => { if (e.target === booker) booker.close(); });

    booker.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const nm = booker.querySelector('#bk-name').value.trim();
      const em = booker.querySelector('#bk-email').value.trim();
      let problem = '';
      if (!day) problem = 'Pick a day.';
      else if (!time) problem = 'Pick a time.';
      else if (!nm) problem = 'Add your name.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) problem = 'Add a valid email.';
      if (problem) { hint.textContent = problem; hint.classList.add('bad'); return; }
      booker.querySelector('.bk-when').textContent = names[day.getDay()] + ', ' + months[day.getMonth()] + ' ' + day.getDate() + ' at ' + time;
      booker.classList.add('done');
    });
  }
}
