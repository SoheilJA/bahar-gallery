/* ============================================================
   cart.js — منطق سبد خرید (localStorage)
   برای اتصال به بک‌اند: فقط متدهای read()/write() را با
   درخواست‌های AJAX جایگزین کنید؛ بقیه‌ی کد دست‌نخورده می‌ماند.
   ============================================================ */
const Cart = {
    KEY: 'bahar_cart',
    listeners: [],
    items: [],

    read() { try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch { return []; } },
    write() { localStorage.setItem(this.KEY, JSON.stringify(this.items)); this.emit(); },

    onChange(fn) { this.listeners.push(fn); },
    emit() { this.items = this.read(); this.renderBadge(); this.listeners.forEach(f => f()); },

    init() {
        this.items = this.read();
        this.renderBadge();
        this.renderDrawer();
        document.addEventListener('click', e => {
            const add = e.target.closest('[data-add]');
            if (add) { e.preventDefault(); this.quickAdd(Number(add.dataset.add)); }
        });
    },

    quickAdd(id) {
        const p = findProduct(id); if (!p) return;
        /* افزودن سریع بدون گزینه؛ در صفحه محصول گزینه‌ها همراه می‌شوند */
        const line = { id, qty: 1, color: p.colors[0], size: p.sizes[0], material: p.material };
        this.addLine(line);
        UI.open('cart');
        UI.toast(`«${p.title}» به سبد اضافه شد`);
    },

    addLine(line) {
        this.items = this.read();
        const same = this.items.find(i => i.id === line.id && i.color === line.color && i.size === line.size && i.material === line.material);
        if (same) same.qty += line.qty; else this.items.push(line);
        this.write();
    },

    setQty(index, qty) {
        this.items = this.read();
        if (!this.items[index]) return;
        this.items[index].qty = Math.max(1, qty);
        this.write();
    },

    remove(index) { this.items = this.read(); this.items.splice(index, 1); this.write(); },
    clear() { this.items = []; localStorage.removeItem(this.KEY); this.emit(); },
    count() { return this.items.reduce((a, i) => a + i.qty, 0); },
    total() { return this.items.reduce((a, i) => a + (findProduct(i.id)?.price || 0) * i.qty, 0); },

    renderBadge() {
        const c = this.count();
        document.querySelectorAll('[data-cart-badge]').forEach(b => {
            b.textContent = faNum(c); b.classList.toggle('hidden', c === 0);
        });
    },

    /* ---------- آف‌کنواس سبد (از سمت چپ) ---------- */
    renderDrawer() {
        const body = document.getElementById('cartDrawerBody');
        const foot = document.getElementById('cartDrawerFooter');
        if (!body) return;

        if (this.count() === 0) {
            body.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-16">
          <div class="w-20 h-20 rounded-full border-2 border-cream-300 flex items-center justify-center text-forest-700/30">${icon('bag', 'w-9 h-9')}</div>
          <p class="mt-6 font-bold text-forest-900">سبد خرید شما خالی است</p>
          <p class="text-sm text-forest-700/60 mt-2 leading-7">هنوز چیزی انتخاب نکرده‌اید؛<br>گالری منتظر شماست.</p>
          <a href="shop.html" data-close class="mt-6 px-6 py-3 bg-forest-900 text-cream-100 text-sm font-bold hover:bg-forest-800 transition-colors">بازگشت به فروشگاه</a>
        </div>`;
            foot.innerHTML = '';
            return;
        }

        body.innerHTML = this.items.map((it, i) => {
            const p = findProduct(it.id); if (!p) return '';
            return `
      <div class="flex gap-3.5 py-4 border-b border-cream-200 last:border-0">
        <a href="product.html?id=${p.id}" class="w-20 h-24 shrink-0 overflow-hidden bg-cream-200">
          <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover">
        </a>
        <div class="flex-1 min-w-0">
          <a href="product.html?id=${p.id}" class="text-sm font-bold text-forest-900 leading-6 line-clamp-2 hover:text-gold-600">${p.title}</a>
          <p class="text-[.7rem] text-forest-700/60 mt-1">${it.color ? 'رنگ' : ''} ${it.size} · ${it.material}</p>
          <div class="flex items-center justify-between mt-2.5">
            <div class="flex items-center border border-cream-300">
              <button data-qty="${i}" data-delta="-1" class="w-7 h-7 flex items-center justify-center text-forest-800 hover:text-gold-600" aria-label="کاهش">${icon('minus', 'w-3.5 h-3.5')}</button>
              <span class="w-8 text-center text-sm font-bold tabular">${faNum(it.qty)}</span>
              <button data-qty="${i}" data-delta="1" class="w-7 h-7 flex items-center justify-center text-forest-800 hover:text-gold-600" aria-label="افزایش">${icon('plus', 'w-3.5 h-3.5')}</button>
            </div>
            <span class="text-sm font-extrabold text-forest-900 tabular">${money(p.price * it.qty)}</span>
          </div>
        </div>
        <button data-remove="${i}" class="self-start p-1.5 text-forest-700/40 hover:text-red-700 transition-colors" aria-label="حذف">${icon('trash', 'w-4 h-4')}</button>
      </div>`;
        }).join('');

        foot.innerHTML = `
      <div class="flex items-center justify-between text-sm">
        <span class="text-forest-700/70">جمع کل (${faNum(this.count())} قلم)</span>
        <span class="font-extrabold text-forest-900 text-base tabular">${money(this.total())}</span>
      </div>
      <a href="cart.html" data-close class="block w-full text-center py-3 bg-forest-900 text-cream-100 font-bold text-sm hover:bg-forest-800 transition-colors">مشاهده‌ی سبد خرید</a>
      <a href="cart.html" data-close class="block w-full text-center py-3 border border-gold-500 text-gold-600 font-bold text-sm hover:bg-gold-50 transition-colors">تسویه‌حساب</a>`;

        foot.querySelectorAll('[data-qty]').forEach(b => b.addEventListener('click', () => {
            const i = +b.dataset.qty;
            Cart.setQty(i, Cart.items[i].qty + (+b.dataset.delta));
            Cart.renderDrawer();
        }));
        foot.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
            Cart.remove(+b.dataset.remove); Cart.renderDrawer(); Cart.renderBadge();
        }));
        /* لینک‌های data-close داخل دراور، همه‌ی پنل‌ها را می‌بندند */
        foot.querySelectorAll('a[data-close]').forEach(a => a.addEventListener('click', () => UI.closeAll()));
    },
};