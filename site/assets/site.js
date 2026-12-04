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
}
