/* ============================================================
   home.js — صفحه‌ی اصلی: هیرو، دسته‌ها، کاروسل‌ها، تستیمونیال
   ============================================================ */
const Home = {
    slides: [
        {
            seed: 'bahar-hero1', kicker: 'مجموعه‌ی پاییز ۱۴۰۳', title: 'خانه‌ای که با نور نفس می‌کشد',
            sub: 'پرده‌های توری و حریرِ گلدوزی‌شده، برای پذیرایی‌هایی که مهمان‌شان نور است.', cta1: 'مشاهده‌ی مجموعه', href1: 'shop.html?cat=tulle'
        },
        {
            seed: 'bahar-hero2', kicker: 'خط تولید اختصاصی بهار', title: 'ظرافتِ ابریشم، ایستادگیِ دوختِ ما',
            sub: 'مخمل شنل، ساتن و گارنت؛ از کارگاه خودمان تا پنجره‌ی شما، با گارانتی دو سال.', cta1: 'پرده‌های پارچه‌ای', href1: 'shop.html?cat=fabric'
        },
        {
            seed: 'bahar-hero3', kicker: 'نسل جدید خانه‌ی هوشمند', title: 'تاریک یا روشن، با یک ریموت',
            sub: 'پرده‌های برقی کناررو و بالارو؛ نصب در یک روز، آرامش برای همیشه.', cta1: 'پرده‌های برقی', href1: 'shop.html?cat=motor'
        },
    ],
    idx: 0,

    init() {
        this.hero();
        this.categories();
        this.carousels();
        this.testimonials();
        this.insta();
        this.blog();
        Carousels.init();
        Countdown.init();
    },

    /* ---------- هیرو ---------- */
    hero() {
        const track = document.getElementById('heroTrack');
        const dots = document.getElementById('heroDots');
        if (!track) return;
        track.innerHTML = this.slides.map((s, i) => `
      <div class="hero-slide ${i === 0 ? 'is-active' : ''}">
        <img src="https://picsum.photos/seed/${s.seed}/1920/1080" alt="" class="absolute inset-0 w-full h-full object-cover">
        <div class="absolute inset-0 bg-forest-950/70"></div>
        <div class="relative h-full max-w-site mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start pb-16" dir="rtl">
          <div class="max-w-xl text-cream-100">
            <p class="text-[.7rem] tracking-[.5em] text-gold-400 font-semibold mb-5">${s.kicker}</p>
            <h1 class="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.25]">${s.title}</h1>
            <div class="w-24 h-px bg-gold-500 my-7"></div>
            <p class="text-cream-100/80 leading-8 sm:text-lg">${s.sub}</p>
            <div class="flex flex-wrap gap-4 mt-9">
              <a href="${s.href1}" class="px-8 py-4 bg-cream-100 text-forest-900 font-bold hover:bg-gold-500 hover:text-white transition-colors text-sm">${s.cta1}</a>
              <a href="contact.html" class="px-8 py-4 border border-gold-500 text-gold-300 font-bold hover:bg-gold-500 hover:text-white transition-colors text-sm flex items-center gap-2">${icon('phone', 'w-4 h-4')}مشاوره‌ی رایگان</a>
            </div>
          </div>
        </div>
      </div>`).join('');
        dots.innerHTML = this.slides.map((_, i) => `<button data-slide="${i}" aria-label="اسلاید ${faNum(i + 1)}" class="w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-gold-500' : 'bg-cream-100/40'} transition-colors"></button>`).join('');
        const go = i => {
            this.idx = (i + this.slides.length) % this.slides.length;
            track.querySelectorAll('.hero-slide').forEach((el, j) => el.classList.toggle('is-active', j === this.idx));
            dots.querySelectorAll('button').forEach((d, j) => d.className = `w-2.5 h-2.5 rounded-full transition-colors ${j === this.idx ? 'bg-gold-500' : 'bg-cream-100/40'}`);
        };
        dots.addEventListener('click', e => { const b = e.target.closest('[data-slide]'); if (b) { go(+b.dataset.slide); this.auto(true); } });
        this.auto();
    },
    auto(reset) {
        clearInterval(this._t);
        this._t = setInterval(() => this.goNext(), 6500);
    },
    goNext() {
        const dots = document.getElementById('heroDots');
        const b = dots.querySelector(`[data-slide="${(this.idx + 1) % this.slides.length}"]`);
        if (b) b.click();
    },

    /* ---------- دسته‌بندی‌ها (داینامیک از CATEGORIES) ---------- */
    categories() {
        const g = document.getElementById('catGrid');
        if (!g) return;
        g.innerHTML = CATEGORIES.map((c, i) => `
      <a href="shop.html?cat=${c.slug}" class="group relative block overflow-hidden bg-forest-900 reveal" style="transition-delay:${i * 70}ms">
        <img src="https://picsum.photos/seed/bahar-cat-${c.slug}/480/600" alt="${c.title}" loading="lazy" class="card-img w-full h-56 sm:h-64 object-cover opacity-90 group-hover:opacity-70">
        <div class="absolute inset-0 flex flex-col justify-end p-5" style="background:linear-gradient(to top, rgba(7,26,19,.85), transparent 65%)">
          <h3 class="text-cream-100 font-extrabold text-lg">${c.title}</h3>
          <p class="text-cream-100/60 text-xs mt-1">${c.items.length ? c.items.length + ' زیر‌دسته' : 'ابزار و لوازم جانبی'}</p>
          <span class="mt-3 inline-flex items-center gap-2 text-gold-400 text-xs font-bold opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
            مشاهده ${icon('chevL', 'w-3.5 h-3.5')}
          </span>
        </div>
      </a>`).join('');
        UI.observeReveals();
    },

    /* ---------- سه کاروسل محصول ---------- */
    carousels() {
        const make = (id, list, opts = {}) => {
            const wrap = document.getElementById(id);
            if (!wrap) return;
            wrap.innerHTML = list.map(p => Components.productCard(p)).join('');
        };
        make('carNew', [...PRODUCTS].filter(p => p.isNew).concat(PRODUCTS.slice(0, 6)).slice(0, 10));
        make('carBest', [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 10));
        make('carDeal', PRODUCTS.filter(p => p.oldPrice));
    },

    /* ---------- تستیمونیال ---------- */
    testimonials() {
        const box = document.getElementById('testiBox');
        if (!box) return;
        let i = 0;
        const render = () => {
            const t = TESTIMONIALS[i];
            box.innerHTML = `
        <div class="text-center max-w-2xl mx-auto">
          <svg class="w-8 h-8 mx-auto text-gold-500" viewBox="0 0 24 24" fill="currentColor"><path d="M7.7 6.4c-2.7 1.2-4.2 3.5-4.2 6.6 0 3 1.9 4.9 4.4 4.9 2.1 0 3.7-1.5 3.7-3.5 0-1.9-1.3-3.2-3-3.2-.4 0-.8.1-1 .2.3-1.4 1.5-2.6 3-3.3l-2.9-1.7Zm8.4 0c-2.7 1.2-4.2 3.5-4.2 6.6 0 3 1.9 4.9 4.4 4.9 2.1 0 3.7-1.5 3.7-3.5 0-1.9-1.3-3.2-3-3.2-.4 0-.8.1-1 .2.3-1.4 1.5-2.6 3-3.3L16.1 6.4Z"/></svg>
          <p class="mt-6 text-lg sm:text-xl leading-[2.2] text-forest-900 font-medium">«${t.text}»</p>
          <div class="mt-7 flex items-center justify-center gap-3">
            <span class="w-11 h-11 rounded-full bg-forest-900 text-gold-400 flex items-center justify-center font-extrabold">${t.name[0]}</span>
            <span class="text-right">
              <span class="block font-bold text-forest-900 text-sm">${t.name}</span>
              <span class="block text-xs text-forest-700/60 mt-0.5">${t.role}</span>
            </span>
          </div>
        </div>`;
        };
        render();
        box.parentElement.querySelector('[data-testi-prev]').addEventListener('click', () => { i = (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; render(); });
        box.parentElement.querySelector('[data-testi-next]').addEventListener('click', () => { i = (i + 1) % TESTIMONIALS.length; render(); });
        setInterval(() => { i = (i + 1) % TESTIMONIALS.length; render(); }, 8000);
    },

    /* ---------- گالری اینستاگرام ---------- */
    insta() {
        const g = document.getElementById('instaGrid');
        if (!g) return;
        g.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `
      <a href="#" class="insta-tile relative block overflow-hidden group">
        <img src="https://picsum.photos/seed/bahar-ig${n}/400/400" alt="نمونه‌کار شماره ${faNum(n)}" loading="lazy" class="w-full aspect-square object-cover">
        <span class="absolute inset-0 bg-forest-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-cream-100">${icon('insta', 'w-6 h-6')}</span>
      </a>`).join('');
    },

    /* ---------- بلاگ: ۱ کارت بزرگ + ۲ کوچک (چیدمان تحریریه‌ای) ---------- */
    blog() {
        const g = document.getElementById('homeBlog');
        if (!g) return;
        const [a, b, c] = POSTS;
        const card = (p, big) => `
      <a href="blog-single.html?id=${p.id}" class="group block bg-white border border-cream-200 hover:shadow-soft transition-shadow overflow-hidden ${big ? 'sm:col-span-2' : ''}">
        <div class="overflow-hidden ${big ? 'aspect-[16/8]' : 'aspect-[16/9]'}">
          <img src="https://picsum.photos/seed/bahar-post${p.id}/900/560" alt="" loading="lazy" class="card-img w-full h-full object-cover">
        </div>
        <div class="p-5">
          <div class="flex items-center gap-3 text-[.68rem] text-gold-600 font-semibold">
            <span>${p.cat}</span><span class="w-1 h-1 rounded-full bg-cream-300"></span><span class="text-forest-700/50">${p.date}</span>
          </div>
          <h3 class="mt-2 font-extrabold text-forest-900 ${big ? 'text-xl sm:text-2xl' : 'text-base'} leading-8 group-hover:text-gold-600 transition-colors">${p.title}</h3>
          ${big ? `<p class="mt-2 text-sm text-forest-700/70 leading-7 line-clamp-2">${p.excerpt}</p>` : ''}
        </div>
      </a>`;
        g.innerHTML = card(a, true) + card(b) + card(c);
    },
};