/* ============================================================
   filters.js — فروشگاه: فیلتر، مرتب‌سازی، گرید/لیست، لود بیشتر
   فیلترها به‌صورت داینامیک از روی داده ساخته می‌شوند؛
   افزودن دسته/رنگ/جنسِ جدید از بک‌اند نیازی به تغییر این فایل ندارد.
   ============================================================ */
const ShopPage = {
    state: { cats: [], subs: [], colors: [], materials: [], min: 0, max: 0, sort: 'new', view: 'grid', page: 1 },
    PER_PAGE: 9,

    init() {
        /* پارامترهای آدرس: shop.html?cat=tulle&sub=حریر */
        const q = UI.params();
        if (q.cat) { this.state.cats = [q.cat]; if (q.sub) this.state.subs = [q.sub]; }
        const prices = PRODUCTS.map(p => p.price);
        this.maxPrice = Math.max(...prices); this.minPrice = Math.min(...prices);
        this.state.min = this.minPrice; this.state.max = this.maxPrice;

        this.buildFilters('desktopFilters');
        this.buildFilters('mobileFilters');
        document.getElementById('sortDesktop').addEventListener('change', e => { this.state.sort = e.target.value; this.state.page = 1; this.render(); });
        document.getElementById('sortMobile').addEventListener('change', e => { this.state.sort = e.target.value; this.state.page = 1; this.render(); });
        document.getElementById('viewGrid').addEventListener('click', () => { this.state.view = 'grid'; this.render(); this.syncViewBtns(); });
        document.getElementById('viewList').addEventListener('click', () => { this.state.view = 'list'; this.render(); this.syncViewBtns(); });
        document.getElementById('loadMore').addEventListener('click', () => { this.state.page++; this.render(true); });
        document.getElementById('clearAllEmpty').addEventListener('click', () => this.clearAll());
        document.getElementById('clearAllM').addEventListener('click', () => this.clearAll());
        /* دراور فیلتر موبایل از همان سازوکار open/close استفاده می‌کند */
        UI.open = UI.open.bind(UI);
        document.addEventListener('click', e => {
            if (e.target.closest('[data-open="filters"]')) {
                e.preventDefault(); UI.closeAll();
                document.getElementById('overlay').classList.add('is-open');
                document.getElementById('filterDrawer').classList.add('is-open');
                document.body.style.overflow = 'hidden';
            }
        });

        /* اسکلتون اولیه (حس حرفه‌ای) */
        const grid = document.getElementById('productGrid');
        grid.innerHTML = Array(6).fill(`<div class="bg-white border border-cream-200"><div class="skeleton aspect-[4/5]"></div><div class="p-5 space-y-3"><div class="skeleton h-3 w-1/3"></div><div class="skeleton h-4 w-4/5"></div><div class="skeleton h-4 w-1/2"></div></div></div>`).join('');
        setTimeout(() => this.render(), 550);
        this.syncViewBtns();
    },

    syncViewBtns() {
        const g = document.getElementById('viewGrid'), l = document.getElementById('viewList');
        const on = 'w-9 h-9 border border-forest-900 text-forest-900 flex items-center justify-center';
        const off = 'w-9 h-9 border border-cream-300 text-forest-700/50 flex items-center justify-center';
        g.className = this.state.view === 'grid' ? on : off; l.className = this.state.view === 'list' ? on : off;
        Components.fillIcons(g.parentElement);
    },

    clearAll() {
        this.state = { ...this.state, cats: [], subs: [], colors: [], materials: [], min: this.minPrice, max: this.maxPrice, page: 1 };
        this.buildFilters('desktopFilters'); this.buildFilters('mobileFilters');
        this.render();
    },

    /* ---------- ساخت UI فیلترها از روی داده ---------- */
    buildFilters(id) {
        const el = document.getElementById(id); if (!el) return;
        const allColors = [...new Set(PRODUCTS.flatMap(p => p.colors))];
        const allMats = [...new Set(PRODUCTS.map(p => p.material))];
        const s = this.state;
        el.innerHTML = `
      <div>
        <h4 class="font-extrabold text-sm mb-4 flex items-center gap-2"><span class="w-4 h-px bg-gold-500"></span>دسته‌بندی</h4>
        <div class="space-y-2.5" data-f-cats>
          ${CATEGORIES.map(c => `
          <label class="flex items-center gap-2.5 text-sm cursor-pointer text-forest-700/85 hover:text-forest-900">
            <input type="checkbox" value="${c.slug}" ${s.cats.includes(c.slug) ? 'checked' : ''} class="accent-[#b39055] w-4 h-4">
            ${c.title} <span class="text-[.65rem] text-forest-700/40 mr-auto">(${faNum(PRODUCTS.filter(p => p.cat === c.slug).length)})</span>
          </label>`).join('')}
        </div>
      </div>
      <div data-f-subs-wrap ${s.cats.length ? '' : 'hidden'}>
        <h4 class="font-extrabold text-sm mb-4 flex items-center gap-2"><span class="w-4 h-px bg-gold-500"></span>زیر‌دسته</h4>
        <div class="space-y-2.5" data-f-subs>
          ${(s.cats.length ? CATEGORIES.filter(c => s.cats.includes(c.slug)).flatMap(c => c.items) : []).map(sub => `
          <label class="flex items-center gap-2.5 text-sm cursor-pointer text-forest-700/85">
            <input type="checkbox" value="${sub}" ${s.subs.includes(sub) ? 'checked' : ''} class="accent-[#b39055] w-4 h-4">${sub}
          </label>`).join('') || '<p class="text-xs text-forest-700/50">زیردسته‌ای ندارد.</p>'}
        </div>
      </div>
      <div>
        <h4 class="font-extrabold text-sm mb-4 flex items-center gap-2"><span class="w-4 h-px bg-gold-500"></span>بازه‌ی قیمت</h4>
        <div class="range-wrap" dir="ltr">
          <div class="range-track"></div><div class="range-fill" data-f-fill></div>
          <input type="range" min="${this.minPrice}" max="${this.maxPrice}" step="50000" value="${s.min}" data-f-min class="absolute inset-0 w-full">
          <input type="range" min="${this.minPrice}" max="${this.maxPrice}" step="50000" value="${s.max}" data-f-max class="absolute inset-0 w-full">
        </div>
        <div class="flex justify-between text-xs font-bold text-forest-900 tabular mt-1" dir="rtl">
          <span data-f-min-label></span><span data-f-max-label></span>
        </div>
      </div>
      <div>
        <h4 class="font-extrabold text-sm mb-4 flex items-center gap-2"><span class="w-4 h-px bg-gold-500"></span>رنگ</h4>
        <div class="flex flex-wrap gap-3" data-f-colors>
          ${allColors.map(c => `
          <button data-color="${c}" class="w-8 h-8 rounded-full border-2 ${s.colors.includes(c) ? 'border-gold-500 scale-110' : 'border-cream-300'} transition-transform" style="background:${c}" aria-label="رنگ ${c}"></button>`).join('')}
        </div>
      </div>
      <div>
        <h4 class="font-extrabold text-sm mb-4 flex items-center gap-2"><span class="w-4 h-px bg-gold-500"></span>جنس پارچه</h4>
        <div class="space-y-2.5" data-f-mats>
          ${allMats.map(m => `
          <label class="flex items-center gap-2.5 text-sm cursor-pointer text-forest-700/85">
            <input type="checkbox" value="${m}" ${s.materials.includes(m) ? 'checked' : ''} class="accent-[#b39055] w-4 h-4">${m}
          </label>`).join('')}
        </div>
      </div>`;
        this.bindFilterEvents(el);
    },

    bindFilterEvents(root) {
        const s = this.state, min = root.querySelector('[data-f-min]'), max = root.querySelector('[data-f-max]'), fill = root.querySelector('[data-f-fill]');
        const labels = () => {
            root.querySelector('[data-f-min-label]').textContent = money(s.min);
            root.querySelector('[data-f-max-label]').textContent = money(s.max);
            const lo = (s.min - this.minPrice) / (this.maxPrice - this.minPrice) * 100;
            const hi = (s.max - this.minPrice) / (this.maxPrice - this.minPrice) * 100;
            fill.style.left = lo + '%'; fill.style.width = (hi - lo) + '%';
        };
        min.addEventListener('input', () => { s.min = Math.min(+min.value, s.max - 50000); labels(); this.debounced(); });
        max.addEventListener('input', () => { s.max = Math.max(+max.value, s.min + 50000); labels(); this.debounced(); });
        labels();

        root.querySelector('[data-f-cats]').addEventListener('change', e => {
            const v = e.target.value, checked = e.target.checked;
            s.cats = checked ? [...s.cats, v] : s.cats.filter(c => c !== v);
            /* زیردسته‌های وابسته به دسته‌های حذف‌شده هم پاک شوند */
            s.subs = s.subs.filter(sub => !CATEGORIES.find(c => c.slug === v && c.items.includes(sub)) || checked);
            this.rebuildSubs(root); this.render();
        });
        const subsBox = root.querySelector('[data-f-subs]');
        if (subsBox) subsBox.addEventListener('change', e => {
            const v = e.target.value;
            s.subs = e.target.checked ? [...s.subs, v] : s.subs.filter(x => x !== v);
            this.render();
        });
        root.querySelector('[data-f-mats]').addEventListener('change', e => {
            const v = e.target.value;
            s.materials = e.target.checked ? [...s.materials, v] : s.materials.filter(x => x !== v);
            this.render();
        });
        root.querySelector('[data-f-colors]').addEventListener('click', e => {
            const b = e.target.closest('[data-color]'); if (!b) return;
            const v = b.dataset.color;
            s.colors = s.colors.includes(v) ? s.colors.filter(c => c !== v) : [...s.colors, v];
            b.classList.toggle('border-gold-500'); b.classList.toggle('scale-110'); b.classList.toggle('border-cream-300');
            this.render();
        });
    },

    rebuildSubs(root) {
        const s = this.state, wrap = root.querySelector('[data-f-subs-wrap]'), box = root.querySelector('[data-f-subs]');
        if (!wrap) return;
        const subs = s.cats.length ? CATEGORIES.filter(c => s.cats.includes(c.slug)).flatMap(c => c.items) : [];
        wrap.classList.toggle('hidden', !s.cats.length);
        box.innerHTML = subs.map(sub => `
      <label class="flex items-center gap-2.5 text-sm cursor-pointer text-forest-700/85">
        <input type="checkbox" value="${sub}" ${s.subs.includes(sub) ? 'checked' : ''} class="accent-[#b39055] w-4 h-4">${sub}
      </label>`).join('') || '<p class="text-xs text-forest-700/50">این دسته زیردسته‌ای ندارد.</p>';
    },

    debounced() { clearTimeout(this._d); this._d = setTimeout(() => { this.state.page = 1; this.render(); }, 350); },

    filtered() {
        const s = this.state;
        let list = PRODUCTS.filter(p =>
            (!s.cats.length || s.cats.includes(p.cat)) &&
            (!s.subs.length || s.subs.includes(p.sub)) &&
            (!s.colors.length || p.colors.some(c => s.colors.includes(c))) &&
            (!s.materials.length || s.materials.includes(p.material)) &&
            (p.price >= s.min && p.price <= s.max));
        const sorters = { new: (a, b) => b.id - a.id, cheap: (a, b) => a.price - b.price, exp: (a, b) => b.price - a.price, sold: (a, b) => b.sold - a.sold };
        return list.sort(sorters[s.sort]);
    },

    render(append = false) {
        const all = this.filtered(), grid = document.getElementById('productGrid');
        const shown = all.slice(0, this.state.page * this.PER_PAGE);
        document.getElementById('resultCount').textContent = `${faNum(all.length)} محصول یافت شد`;
        document.getElementById('emptyState').classList.toggle('hidden', all.length > 0);
        grid.classList.toggle('hidden', all.length === 0);
        document.getElementById('loadMore').classList.toggle('hidden', shown.length >= all.length);

        const cls = this.state.view === 'grid'
            ? 'grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6'
            : 'flex flex-col gap-4';
        grid.className = cls + ' mt-6';
        /* در حالت کاروسلی نیست؛ عرض کارت‌ها را در گرید نرمال می‌کنیم */
        grid.innerHTML = shown.map(p => Components.productCard(p, { list: this.state.view === 'list' })).join('')
            .replaceAll('class="product-card group', 'style="min-width:0" class="product-card group');
        grid.querySelectorAll('.product-card').forEach(c => c.style.minWidth = '0');
        this.renderChips();
    },

    renderChips() {
        const s = this.state, box = document.getElementById('activeChips');
        const chips = [];
        s.cats.forEach(c => chips.push({ k: 'cats', v: c, t: catTitle(c) }));
        s.subs.forEach(v => chips.push({ k: 'subs', v, t: v }));
        s.colors.forEach(v => chips.push({ k: 'colors', v, t: 'رنگ' }));
        s.materials.forEach(v => chips.push({ k: 'materials', v, t: v }));
        if (s.min > this.minPrice || s.max < this.maxPrice) chips.push({ k: 'price', v: '', t: 'محدوده‌ی قیمت' });
        box.innerHTML = chips.map(c => `
      <button data-chip-k="${c.k}" data-chip-v="${encodeURIComponent(c.v)}" class="flex items-center gap-2 bg-white border border-cream-300 px-3.5 py-1.5 text-xs font-semibold hover:border-gold-500 transition-colors">
        ${c.t}<span class="text-forest-700/40" data-icon="x" data-icon-cls="w-3 h-3"></span>
      </button>`).join('');
        Components.fillIcons(box);
        box.querySelectorAll('[data-chip-k]').forEach(b => b.addEventListener('click', () => {
            const k = b.dataset.chipK, v = decodeURIComponent(b.dataset.chipV || '');
            if (k === 'price') { s.min = this.minPrice; s.max = this.maxPrice; }
            else s[k] = s[k].filter(x => x !== v);
            s.page = 1; this.buildFilters('desktopFilters'); this.buildFilters('mobileFilters'); this.render();
        }));
    },
};