/* ============================================================
   cartPage.js — صفحه‌ی کامل سبد خرید + کد تخفیف + خلاصه سفارش
   ============================================================ */
const CartPage = {
    promo: null, /* { type:'percent'|'ship', value } */

    init() {
        this.render();
        Cart.onChange(() => this.render());
        document.getElementById('clearCart').addEventListener('click', () => { Cart.clear(); UI.toast('سبد خرید خالی شد', false); });
        document.getElementById('promoForm').addEventListener('submit', e => { e.preventDefault(); this.applyPromo(); });
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            if (Cart.count() === 0) return UI.toast('سبد خرید خالی است', false);
            location.href = 'order-success.html';
        });
    },

    applyPromo() {
        const code = document.getElementById('promoInput').value.trim().toUpperCase();
        const msg = document.getElementById('promoMsg');
        msg.classList.remove('hidden');
        if (code === 'BAHAR10') { this.promo = { type: 'percent', value: 10 }; msg.textContent = 'کد تخفیف ۱۰٪ اعمال شد.'; msg.className = 'text-xs mt-2 text-gold-700'; }
        else if (code === 'SHIPFREE') { this.promo = { type: 'ship', value: 1 }; msg.textContent = 'ارسال رایگان اعمال شد.'; msg.className = 'text-xs mt-2 text-gold-700'; }
        else { this.promo = null; msg.textContent = 'این کد معتبر نیست.'; msg.className = 'text-xs mt-2 text-red-700'; }
        this.render(true);
    },

    calc() {
        const sub = Cart.total();
        let ship = sub >= 5000000 ? 0 : 250000;
        let off = 0;
        if (this.promo?.type === 'percent') off = Math.min(sub * this.promo.value / 100, 500000);
        if (this.promo?.type === 'ship') ship = 0;
        return { sub, ship, off, total: sub + ship - off };
    },

    render(keepPromoMsg = false) {
        const items = Cart.items, full = document.getElementById('cartFull'), empty = document.getElementById('cartEmpty');
        empty.classList.toggle('hidden', items.length > 0);
        full.classList.toggle('hidden', items.length === 0);
        if (!items.length) return;

        document.getElementById('cartItems').innerHTML = items.map((it, i) => {
            const p = findProduct(it.id); if (!p) return '';
            return `
      <div class="grid md:grid-cols-[1fr_9rem_10rem_3rem] gap-6 items-center py-6 border-b border-cream-200">
        <div class="flex gap-4">
          <a href="product.html?id=${p.id}" class="w-24 h-28 shrink-0 overflow-hidden bg-cream-200"><img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover"></a>
          <div class="min-w-0">
            <a href="product.html?id=${p.id}" class="font-bold leading-7 line-clamp-2 hover:text-gold-600">${p.title}</a>
            <p class="text-xs text-forest-700/60 mt-1.5">${it.size} · ${it.material}</p>
            <span class="inline-block w-3.5 h-3.5 rounded-full border border-cream-300 align-middle" style="background:${it.color}"></span>
            <p class="text-xs text-forest-700/50 mt-2 tabular">قیمت واحد: ${money(p.price)}</p>
          </div>
        </div>
        <div class="flex items-center border border-cream-300 w-fit bg-white md:mx-auto">
          <button data-qty="${i}" data-d="1" class="w-9 h-9 flex items-center justify-center hover:text-gold-600" aria-label="افزایش"><span data-icon="plus" data-icon-cls="w-3.5 h-3.5"></span></button>
          <span class="w-10 text-center font-bold tabular">${faNum(it.qty)}</span>
          <button data-qty="${i}" data-d="-1" class="w-9 h-9 flex items-center justify-center hover:text-gold-600" aria-label="کاهش"><span data-icon="minus" data-icon-cls="w-3.5 h-3.5"></span></button>
        </div>
        <span class="font-extrabold tabular md:text-center">${money(p.price * it.qty)}</span>
        <button data-rm="${i}" class="justify-self-end p-2 text-forest-700/40 hover:text-red-700 transition-colors md:justify-self-center" aria-label="حذف"><span data-icon="trash" data-icon-cls="w-4.5 h-4.5 w-5 h-5"></span></button>
      </div>`;
        }).join('');
        Components.fillIcons(document.getElementById('cartItems'));

        document.querySelectorAll('[data-qty]').forEach(b => b.addEventListener('click', () => {
            Cart.setQty(+b.dataset.qty, Cart.items[+b.dataset.qty].qty + (+b.dataset.d)); this.render();
        }));
        document.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { Cart.remove(+b.dataset.rm); this.render(); }));

        const c = this.calc();
        const set = (k, v) => document.querySelector(`[data-sum="${k}"]`).textContent = money(v);
        set('sub', c.sub); set('ship', c.ship); set('total', c.total);
        document.querySelector('[data-row="off"]').classList.toggle('hidden', !c.off);
        if (c.off) { set('off', c.off); document.querySelector('[data-sum="code"]').textContent = this.promo?.type === 'percent' ? '٪' + faNum(this.promo.value) : ''; }
        if (!keepPromoMsg) document.getElementById('promoMsg').classList.add('hidden');
    },
};