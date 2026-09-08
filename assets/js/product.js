/* ============================================================
   product.js — صفحه‌ی تک محصول
   محصول از کوئری‌استرینگ خوانده می‌شود: product.html?id=7
   ============================================================ */
const ProductPage = {
    qty: 1, sel: {},

    init() {
        const p = findProduct(UI.params().id) || PRODUCTS[0];
        this.p = p; this.sel = { color: p.colors[0], size: p.sizes[0], material: p.material };
        this.gallery(); this.info(); this.options(); this.qtyInput(); this.tabs(); this.reviews(); this.related();
        Carousels.init();
        document.getElementById('addBtn').addEventListener('click', () => {
            Cart.addLine({ id: p.id, qty: this.qty, color: this.sel.color, size: this.sel.size, material: this.sel.material });
            Cart.renderDrawer(); UI.open('cart');
            UI.toast(`«${p.title}» به سبد اضافه شد`);
        });
        document.getElementById('favBtn').addEventListener('click', e => {
            const s = e.currentTarget.querySelector('svg');
            s.classList.toggle('fill-current'); s.classList.toggle('text-red-600');
            UI.toast('به علاقه‌مندی‌ها اضافه شد');
        });
    },

    gallery() {
        const p = this.p;
        const imgs = [0, 1, 2, 3].map(i => `https://picsum.photos/seed/bahar-p${p.id}${i ? '-' + i : ''}/900/900`);
        this.imgs = imgs; this.gi = 0;
        const main = document.getElementById('mainImg');
        main.src = imgs[0]; main.alt = p.title;
        document.getElementById('thumbs').innerHTML = imgs.map((src, i) => `
      <button data-thumb="${i}" class="w-20 h-20 shrink-0 overflow-hidden border-2 ${i === 0 ? 'border-gold-500' : 'border-cream-200'} bg-white">
        <img src="${src}" alt="تصویر ${faNum(i + 1)}" class="w-full h-full object-cover">
      </button>`).join('');
        document.getElementById('thumbs').addEventListener('click', e => {
            const b = e.target.closest('[data-thumb]'); if (!b) return;
            this.gi = +b.dataset.thumb; main.src = imgs[this.gi];
            document.querySelectorAll('[data-thumb]').forEach((t, j) => t.className = `w-20 h-20 shrink-0 overflow-hidden border-2 ${j === this.gi ? 'border-gold-500' : 'border-cream-200'} bg-white`);
        });
        /* لایت‌باکس */
        const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
        const openLb = () => { lbImg.src = imgs[this.gi]; lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
        document.getElementById('zoomBtn').addEventListener('click', openLb);
        main.parentElement.addEventListener('click', openLb);
        document.getElementById('lbClose').addEventListener('click', () => UI.closeAll());
        lb.addEventListener('click', e => { if (e.target === lb) UI.closeAll(); });
        document.getElementById('lbNext').addEventListener('click', () => { this.gi = (this.gi + 1) % imgs.length; lbImg.src = imgs[this.gi]; });
        document.getElementById('lbPrev').addEventListener('click', () => { this.gi = (this.gi - 1 + imgs.length) % imgs.length; lbImg.src = imgs[this.gi]; });
    },

    info() {
        const p = this.p;
        document.title = `${p.title} | گالری پرده بهار`;
        document.getElementById('crumb').innerHTML = `
      <a href="index.html" class="hover:text-gold-600">خانه</a>
      <span class="text-gold-500" data-icon="chevL" data-icon-cls="w-3 h-3"></span>
      <a href="shop.html" class="hover:text-gold-600">فروشگاه</a>
      <span class="text-gold-500" data-icon="chevL" data-icon-cls="w-3 h-3"></span>
      <a href="shop.html?cat=${p.cat}" class="hover:text-gold-600">${catTitle(p.cat)}</a>
      <span class="text-gold-500" data-icon="chevL" data-icon-cls="w-3 h-3"></span>
      <span class="text-forest-900 font-semibold">${p.title}</span>`;
        document.getElementById('pCat').textContent = catTitle(p.cat) + (p.sub !== '—' ? ' — ' + p.sub : '');
        document.getElementById('pTitle').textContent = p.title;
        document.getElementById('pStars').innerHTML = Components.stars(p.rating);
        document.getElementById('pRating').textContent = faNum(p.rating) + ' از ۵';
        document.getElementById('pSold').textContent = `(${faNum(p.sold)} خرید موفق)`;
        document.getElementById('pPrice').textContent = money(p.price);
        if (p.oldPrice) {
            const off = Math.round((1 - p.price / p.oldPrice) * 100);
            document.getElementById('pOld').textContent = money(p.oldPrice); document.getElementById('pOld').classList.remove('hidden');
            const b = document.getElementById('pOff'); b.textContent = `٪${faNum(off)} تخفیف ویژه`; b.classList.remove('hidden');
        }
        document.getElementById('pDesc').textContent =
            `${p.title}؛ از مجموعه‌ی ${catTitle(p.cat)} گالری بهار. پارچه‌ی درجه‌یک با دوخت اختصاصی به اندازه‌ی پنجره‌ی شما، لایه‌بندی دقیق چین‌ها و نصب توسط تیم فنی خودمان. برای انتخاب دقیق‌تر متراژ و رنگ، با مشاوران ما تماس بگیرید یا مستقیم سفارش دهید؛ اندازه‌گیری در تهران رایگان است.`;
    },

    options() {
        const p = this.p, self = this;
        const colorName = document.getElementById('colorName');
        colorName.textContent = '— انتخاب‌شده';
        document.getElementById('pColors').innerHTML = p.colors.map((c, i) => `
      <button data-opt="color" data-v="${c}" class="w-10 h-10 rounded-full border-2 ${i === 0 ? 'border-gold-500 scale-110' : 'border-cream-300'} transition-transform" style="background:${c}" aria-label="رنگ ${i + 1}"></button>`).join('');
        document.getElementById('pSizes').innerHTML = p.sizes.map((s, i) => `
      <button data-opt="size" data-v="${s}" class="px-5 py-2.5 border text-sm font-bold ${i === 0 ? 'border-forest-900 bg-forest-900 text-cream-100' : 'border-cream-300 text-forest-700'} transition-colors">${s}</button>`).join('');
        document.getElementById('pMats').innerHTML = [p.material, 'ترکیبی', 'سفارشی مشتری'].filter((v, i, a) => a.indexOf(v) === i).map((m, i) => `
      <button data-opt="material" data-v="${m}" class="px-5 py-2.5 border text-sm font-bold ${i === 0 ? 'border-forest-900 bg-forest-900 text-cream-100' : 'border-cream-300 text-forest-700'} transition-colors">${m}</button>`).join('');
        document.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => {
            const { opt, v } = btn.dataset;
            self.sel[opt] = v;
            btn.parentElement.querySelectorAll('[data-opt]').forEach(b => {
                if (b.dataset.opt !== opt) return;
                if (opt === 'color') { b.classList.toggle('border-gold-500', b === btn); b.classList.toggle('scale-110', b === btn); b.classList.toggle('border-cream-300', b !== btn); }
                else { b.className = b === btn ? 'px-5 py-2.5 border text-sm font-bold border-forest-900 bg-forest-900 text-cream-100 transition-colors' : 'px-5 py-2.5 border text-sm font-bold border-cream-300 text-forest-700 transition-colors'; }
            });
            if (opt === 'color') colorName.textContent = '— انتخاب‌شده';
        }));
    },

    qtyInput() {
        const el = document.getElementById('qty');
        document.getElementById('qtyPlus').addEventListener('click', () => { this.qty++; el.textContent = faNum(this.qty); });
        document.getElementById('qtyMinus').addEventListener('click', () => { if (this.qty > 1) { this.qty--; el.textContent = faNum(this.qty); } });
    },

    tabs() {
        const p = this.p;
        document.getElementById('tab-desc').innerHTML = `
      <p>${document.getElementById('pDesc').textContent}</p>
      <h3 class="font-extrabold text-lg mt-8 mb-3">آنچه همراه پرده‌ی خود دریافت می‌کنید</h3>
      <ul class="space-y-2.5 text-sm text-forest-700/85">
        <li class="flex gap-2.5"><span class="text-gold-600 mt-1" data-icon="check" data-icon-cls="w-4 h-4"></span>دوخت اختصاصی به متراژ سفارشی با پارچه‌ی اورجینال کارخانه</li>
        <li class="flex gap-2.5"><span class="text-gold-600 mt-1" data-icon="check" data-icon-cls="w-4 h-4"></span>ریل، فینال و اکسسوری‌های استاندارد (در صورت سفارش ریل برقی، موتور با گارانتی ۵ ساله)</li>
        <li class="flex gap-2.5"><span class="text-gold-600 mt-1" data-icon="check" data-icon-cls="w-4 h-4"></span>راهنمای شست‌وشو و نگهداری اختصاصی این جنس پارچه</li>
        <li class="flex gap-2.5"><span class="text-gold-600 mt-1" data-icon="check" data-icon-cls="w-4 h-4"></span>گارانتی دو ساله‌ی دوخت، رخت‌کردگی و ثبات رنگ</li>
      </ul>`;
        document.getElementById('specRows').innerHTML = [
            ['دسته‌بندی', catTitle(p.cat) + (p.sub !== '—' ? ' — ' + p.sub : '')],
            ['جنس', p.material],
            ['سایزهای موجود', p.sizes.join(' ، ')],
            ['رنگ‌های موجود', `${faNum(p.colors.length)} رنگ`],
            ['عرض مفید', 'تا ۶ متر (بدون وصله)'],
            ['قابلیت شست‌وشو', 'دستگاهی تا ۳۰ درجه'],
            ['گارانتی', '۲۴ ماه'],
            ['ارسال', '۳ روز کاری (تهران) / ۵ روز (شهرستان)'],
        ].map(([k, v]) => `<tr class="odd:bg-cream-50"><th class="text-right font-bold py-3.5 pr-4 pl-2 w-44 align-top text-sm">${k}</th><td class="py-3.5 pl-4 text-forest-700/85 text-sm">${v}</td></tr>`).join('');
        Components.fillIcons(document.getElementById('tab-desc'));

        document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.className = 'tab-btn font-extrabold text-sm py-4 border-b-2 border-transparent text-forest-700/50');
            btn.className = 'tab-btn font-extrabold text-sm py-4 border-b-2 border-forest-900';
            document.querySelectorAll('.tab-panel').forEach(pn => pn.classList.add('hidden'));
            document.getElementById('tab-' + btn.dataset.tab).classList.remove('hidden');
        }));
    },

    reviews() {
        const demo = [
            { name: 'سارا محمدی', date: '۲ هفته پیش', r: 5, text: 'دقیقاً همون چیزی بود که در مشاوره گفتن. دوختش واقعاً تمیزه و نور پذیرایی رو مهندسی کرد.' },
            { name: 'رضا کاشانی', date: '۱ ماه پیش', r: 4, text: 'کیفیت پارچه عالیه؛ فقط ارسال یک روز دیرتر شد که پشتیبانی بابتش عذرخواهی و جبران کرد.' },
            { name: 'الهام ن.', date: '۲ ماه پیش', r: 5, text: 'سومین خریدم از بهاره. این یکی برای اتاق خواب؛ حریرش بی‌نظیره.' },
        ];
        document.getElementById('revCount').textContent = `(${faNum(demo.length)})`;
        const render = () => document.getElementById('revList').innerHTML = demo.map(r => `
      <div class="py-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center font-bold text-sm">${r.name[0]}</span>
            <span class="font-bold text-sm">${r.name}</span>
          </div>
          <div class="flex items-center gap-3 text-xs text-forest-700/50">
            <span class="flex text-gold-500">${Components.stars(r)}</span><span>${r.date}</span>
          </div>
        </div>
        <p class="text-sm text-forest-700/85 leading-7 mt-3">${r.text}</p>
      </div>`).join('');
        render();
        /* ستاره‌های فرم */
        const st = document.getElementById('revStars'); let pick = 5;
        st.innerHTML = [1, 2, 3, 4, 5].map(i => `<button data-star="${i}" class="hover:scale-110 transition-transform">${icon('star', 'w-6 h-6 fill-current')}</button>`).join('');
        const paint = n => st.querySelectorAll('[data-star]').forEach(b => b.querySelector('svg').className = `w-6 h-6 ${+b.dataset.star <= n ? 'fill-current' : 'fill-none'}`);
        paint(5);
        st.addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (b) { pick = +b.dataset.star; paint(pick); } });
        st.addEventListener('mouseover', e => { const b = e.target.closest('[data-star]'); if (b) paint(+b.dataset.star); });
        st.addEventListener('mouseleave', () => paint(pick));
        document.getElementById('revForm').addEventListener('submit', e => {
            e.preventDefault();
            const ta = e.target.querySelector('textarea');
            if (!ta.value.trim()) { ta.closest('form').querySelector('[data-err]').classList.remove('hidden'); return; }
            demo.unshift({ name: 'شما', date: 'همین حالا', r: pick, text: ta.value.trim() });
            ta.value = ''; render();
            UI.toast('دیدگاه شما ثبت شد و پس از تأیید نمایش داده می‌شود');
        });
    },

    related() {
        const rel = PRODUCTS.filter(x => x.cat === this.p.cat && x.id !== this.p.id).concat(PRODUCTS.filter(x => x.cat !== this.p.cat)).slice(0, 8);
        document.getElementById('relTrack').innerHTML = rel.map(p => `<div class="w-[15rem] sm:w-[17rem] shrink-0" style="scroll-snap-align:start">${Components.productCard(p)}</div>`).join('');
    },
};