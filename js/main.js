    /* ===== Nav scroll state ===== */
    const nav = document.getElementById('nav');
    const buybar = document.getElementById('buybar');
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
      buybar.classList.toggle('show', window.scrollY > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ===== Scroll reveal ===== */
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('in'));
    }

    /* ===== Count-up numbers ===== */
    const counters = document.querySelectorAll('[data-count]');
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        cio.unobserve(el);
        const to = parseInt(el.dataset.count, 10);
        const prefix = el.dataset.prefix || '';
        const t0 = performance.now();
        const dur = 1400;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(eased * to);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));

    /* ===== Countdown (48h from first visit, persisted) ===== */
    (function () {
      const KEY = 'cfd_offer_deadline';
      const HOURS = 48;
      let dl = parseInt(localStorage.getItem(KEY) || '0', 10);
      const now = Date.now();
      if (!dl || dl < now) { dl = now + HOURS * 3600 * 1000; localStorage.setItem(KEY, String(dl)); }
      const h = document.getElementById('cd-h');
      const m = document.getElementById('cd-m');
      const s = document.getElementById('cd-s');
      const pad = (n) => String(n).padStart(2, '0');
      const tick = () => {
        const left = Math.max(0, Math.floor((dl - Date.now()) / 1000));
        h.textContent = pad(Math.floor(left / 3600));
        m.textContent = pad(Math.floor((left % 3600) / 60));
        s.textContent = pad(left % 60);
      };
      tick();
      setInterval(tick, 1000);
    })();

    /* ===== FAQ accordion ===== */
    document.querySelectorAll('.faq__item').forEach((item) => {
      const q = item.querySelector('.faq__q');
      const a = item.querySelector('.faq__a');
      q.addEventListener('click', () => {
        const open = item.classList.contains('open');
        document.querySelectorAll('.faq__item.open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq__a').style.maxHeight = null;
            other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('open', !open);
        q.setAttribute('aria-expanded', String(!open));
        a.style.maxHeight = open ? null : a.scrollHeight + 'px';
      });
    });

    /* ===== Buy buttons guard (link Hotmart ainda não definido) ===== */
    document.querySelectorAll('.js-buy').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        if (btn.getAttribute('href') === '#') {
          ev.preventDefault();
          alert('Link de compra ainda não configurado.\n\nAssim que a Adriana tiver a página do produto no Hotmart, é só substituir o href="#" dos botões de compra pelo link real.');
        }
      });
    });