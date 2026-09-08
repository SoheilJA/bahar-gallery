/* ============================================================
   ui.js — رویدادهای مشترک + مدیریت پنل‌ها + جستجو + toast
   نقطه‌ی ورود هر صفحه:  App.init(PageModule)
   ============================================================ */
const UI = {
    escapeTrap: false,

    bind() {
        /* --- بازکردن پنل‌ها --- */
        document.addEventListener('click', e => {
            const opener = e.target.closest('[data-open]');
            if (opener) { e.preventDefault(); UI.open(opener.dataset.open); return; }
            if (e.target.closest('[data-close]') || e.target.id === 'overlay') { UI.closeAll(); return; }
        });

        /* --- منوی کاربر (dropdown) --- */
        const um = document.querySelector('[data-user-menu]');
        if (um) {
            const dd = um.querySelector('[data-user-dropdown]');
            const show = () => dd.classList.remove('hidden');
            const hide = () => dd.classList.add('hidden');
            um.querySelector('button').addEventListener('click', e => { e.stopPropagation(); dd.classList.contains('hidden') ? show() : hide(); });
            um.addEventListener('mouseleave', hide);
            document.addEventListener('click', hide);
        }

        /* --- مگامنو (فقط دسکتاپ؛ hover با تأخیر) --- */
        const trigger = document.querySelector('[data-mega-trigger]');
        const panel = document.getElementById('megaPanel');
        if (trigger && panel) {
            let t;
            const show = () => { clearTimeout(t); panel.classList.add('is-open'); trigger.classList.add('text-gold-600'); };
            const hide = () => { t = setTimeout(() => { panel.classList.remove('is-open'); trigger.classList.remove('text-gold-600'); }, 180); };
            [trigger, panel].forEach(el => { el.addEventListener('mouseenter', show); el.addEventListener('mouseleave', hide); });
        }

        /* --- آکاردئون‌های عمومی (data-acc) --- */
        document.addEventListener('click', e => {
            const btn = e.target.closest('[data-acc-btn]');
            if (!btn) return;
            const body = btn.parentElement.querySelector('[data-acc-body]');
            const iconEl = btn.querySelector('svg:last-child');
            body.classList.toggle('hidden');
            if (iconEl) iconEl.style.transform = body.classList.contains('hidden') ? '' : 'rotate(180deg)';
        });

        /* --- Esc برای بستن همه --- */
        document.addEventListener('keydown', e => { if (e.key === 'Escape') UI.closeAll(); });

        /* --- آیکون‌های placeholder: جایگزینی sparkle (در فوتر header استفاده شده) --- */
        document.querySelectorAll('[data-icon="sparkle"]').forEach(el => el.innerHTML = icon('star', 'w-4 h-4'));

        /* --- جستجوی زنده / اتوکامپلیت --- */
        document.querySelectorAll('input[data-search]').forEach(input => {
            const box = input.closest('div').querySelector('[data-search-results]');
            input.addEventListener('input', () => UI.renderSearch(input.value.trim(), box, input));
        });

        /* --- هدر: بستن نتایج جستجو با کلیک بیرون --- */
        document.addEventListener('click', e => {
            if (!e.target.closest('[data-search]') && !e.target.closest('[data-search-results]')) {
                document.querySelectorAll('[data-search-results]').forEach(b => b.classList.add('hidden'));
            }
        });
    },

    renderSearch(q, box, input) {
        if (!box) return;
        const overlay = input.closest('#searchOverlay');
        if (!q) { box.classList.add('hidden'); return; }
        const res = PRODUCTS.filter(p => (p.title + ' ' + p.sub + ' ' + catTitle(p.cat)).includes(q)).slice(0, 6);
        const html = res.length ? res.map(p => `
      <a href="product.html?id=${p.id}" class="flex items-center gap-3.5 p-3 hover:bg-cream-100 transition-colors" data-goto>
        <img src="https://picsum.photos/seed/bahar-p${p.id}/96/96" alt="" class="w-12 h-12 object-cover shrink-0">
        <span class="flex-1 min-w-0">
          <span class="block text-sm font-bold text-forest-900 truncate">${p.title}</span>
          <span class="block text-[.7rem] text-gold-600 mt-0.5">${catTitle(p.cat)} · ${p.sub}</span>
        </span>
        <span class="text-xs text-forest-900 font-bold tabular whitespace-nowrap">${money(p.price)}</span>
      </a>`).join('') : `<p class="p-5 text-sm text-forest-700/60 text-center">نتیجه‌ای برای «${q}» پیدا نشد.</p>`;
        box.innerHTML = html;
        box.classList.remove('hidden');
        if (overlay) { overlay.classList.remove('hidden'); overlay.classList.add('flex'); }
        box.querySelectorAll('[data-goto]').forEach(a => a.addEventListener('click', () => UI.closeAll()));
    },

    open(name) {
        UI.closeAll();
        const o = document.getElementById('overlay'); o.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (name === 'cart') document.getElementById('cartDrawer').classList.add('is-open');
        if (name === 'menu') document.getElementById('mobileMenu').classList.add('is-open');
        if (name === 'search') {
            const s = document.getElementById('searchOverlay');
            s.classList.remove('hidden'); s.classList.add('flex');
            setTimeout(() => s.querySelector('input').focus(), 50);
        }
    },

    closeAll() {
        document.getElementById('overlay')?.classList.remove('is-open');
        document.getElementById('cartDrawer')?.classList.remove('is-open');
        document.getElementById('mobileMenu')?.classList.remove('is-open');
        const s = document.getElementById('searchOverlay');
        if (s) { s.classList.add('hidden'); s.classList.remove('flex'); }
        const lb = document.getElementById('lightbox'); if (lb) lb.classList.remove('is-open');
        document.body.style.overflow = '';
    },

    /* --- toast --- */
    toast(msg, ok = true) {
        let wrap = document.getElementById('toastWrap');
        if (!wrap) { wrap = document.createElement('div'); wrap.id = 'toastWrap'; wrap.className = 'fixed top-5 inset-x-0 z-[100] flex flex-col items-center gap-2 px-4 pointer-events-none'; document.body.appendChild(wrap); }
        const t = document.createElement('div');
        t.className = 'toast pointer-events-auto flex items-center gap-2.5 bg-white border border-cream-300 shadow-soft px-4 py-3 text-sm font-bold text-forest-900 max-w-sm';
        t.innerHTML = `<span class="${ok ? 'text-gold-600' : 'text-red-700'}">${icon(ok ? 'checkC' : 'x', 'w-5 h-5')}</span>${msg}`;
        wrap.appendChild(t);
        setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, 3200);
    },

    /* --- reveal on scroll --- */
    observeReveals() {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
        document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    },

    /* --- پارامترهای آدرس --- */
    params() { return Object.fromEntries(new URLSearchParams(location.search)); },
};

/* --- نقطه‌ی ورود مشترک صفحات --- */
const App = {
    init(page) {
        document.addEventListener('DOMContentLoaded', () => {
            Components.mountAll();
            UI.bind();
            Cart.init();
            Cart.onChange(() => Cart.renderDrawer());
            UI.observeReveals();
            if (typeof Components !== 'undefined' && Components.breadcrumb && document.querySelector('[data-breadcrumb]')) {
                const el = document.querySelector('[data-breadcrumb]');
                el.innerHTML = Components.breadcrumb(JSON.parse(el.dataset.breadcrumb));
                Components.fillIcons(el);
            }
            if (page && page.init) page.init();
            if (window.lucide) window.lucide.createIcons();
        });
    },
};