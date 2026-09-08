/* ============================================================
   dashboard.js — تب‌های پیشخوان + جزئیات سفارش با استپر
   داده‌های نمونه؛ در Livewire از متغیرهای کامپوننت تأمین می‌شود.
   ============================================================ */
const ORDERS = [
    {
        no: 'BH-۲۸۴۵۹۱', date: '۳ آبان ۱۴۰۳', price: 7250000, status: 1, /* 0..3 = مرحله */
        items: [{ id: 7, qty: 2, size: '۳ متری' }, { id: 23, qty: 1, size: '۲.۴ متری' }]
    },
    {
        no: 'BH-۱۹۰۲۳۴', date: '۱۹ مرداد ۱۴۰۳', price: 3450000, status: 3,
        items: [{ id: 4, qty: 1, size: '۲.۵ متری' }]
    },
    {
        no: 'BH-۰۴۴۸۱۲', date: '۲ تیر ۱۴۰۳', price: 5800000, status: -1, /* لغوشده */
        items: [{ id: 21, qty: 1, size: '۴ متری' }]
    },
];

const DashPage = {
    init() {
        const go = name => {
            document.querySelectorAll('[data-section]').forEach(s => s.classList.toggle('hidden', s.dataset.section !== name));
            document.querySelectorAll('.dash-nav').forEach(b => {
                const on = 'dash-nav w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-right bg-cream-100 border-r-2 border-gold-500';
                const off = 'dash-nav w-full flex items-center gap-3 px-5 py-4 text-sm font-bold text-right hover:bg-cream-50';
                b.className = b.dataset.gotoSection === name ? on : off;
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        document.querySelectorAll('[data-goto-section]').forEach(b => b.addEventListener('click', () => go(b.dataset.gotoSection)));
        go('profile');

        /* فرم آدرس */
        const af = document.getElementById('addrForm');
        document.querySelectorAll('[data-toggle-addr-form]').forEach(b => b.addEventListener('click', () => {
            af.classList.toggle('hidden'); af.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }));
        af.addEventListener('submit', e => { e.preventDefault(); af.classList.add('hidden'); UI.toast('آدرس جدید ذخیره شد'); });

        /* جزئیات سفارش */
        document.querySelectorAll('[data-order]').forEach(b => b.addEventListener('click', () => this.showOrder(+b.dataset.order)));
        document.getElementById('odClose').addEventListener('click', () => document.getElementById('orderDetail').classList.add('hidden'));
    },

    showOrder(i) {
        const o = ORDERS[i], box = document.getElementById('orderDetail');
        document.getElementById('odNo').textContent = o.no;
        /* استپر: لغو ⇒ هیچ مرحله‌ای روشن نیست */
        const done = n => o.status >= n ? 'is-done' : '';
        document.getElementById('odSteps').innerHTML = `
      <span class="step-dot ${done(0)} ${o.status < 0 ? 'opacity-30' : ''}"></span><span class="step-line ${done(1)}"></span>
      <span class="step-dot ${done(1)}"></span><span class="step-line ${done(2)}"></span>
      <span class="step-dot ${done(2)}"></span><span class="step-line ${done(3)}"></span>
      <span class="step-dot ${done(3)}"></span>`;
        document.getElementById('odItems').innerHTML = o.items.map(it => {
            const p = findProduct(it.id);
            return `
      <div class="flex items-center gap-4 py-5">
        <img src="${p.image}" alt="${p.title}" class="w-16 h-20 object-cover shrink-0">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-6">${p.title}</p>
          <p class="text-xs text-forest-700/60 mt-1">${it.size} · تعداد ${faNum(it.qty)}</p>
        </div>
        <span class="text-sm font-extrabold tabular">${money(p.price * it.qty)}</span>
      </div>`;
        }).join('');
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
};