/* ============================================================
   components.js — کامپوننت‌های مشترک (هدر، فوتر، دراورها، …)
   این فایل تمام [data-component]های صفحه را رندر می‌کند تا ساختار
   هدر/فوتر/سبد در همه‌ی صفحات یکسان بماند.
   برای تبدیل به Blade: هر تابع رندر ⇐ یک partial مستقل.
   ============================================================ */

/* --- آیکون‌های SVG (سبک Heroicons، استروک 1.5) --- */
const I = (d, extra = '') => `<svg class="ICONCLS" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${d}" ${extra}/></svg>`;
const ICONS = {
    bag: I('M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.393 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.107ZM15.75 10.5V6'),
    search: I('m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'),
    user: I('M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z'),
    menu: I('M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'),
    x: I('M6 18 18 6M6 6l12 12'),
    chevD: I('m19.5 8.25-7.5 7.5-7.5-7.5'),
    chevL: I('M15.75 19.5 8.25 12l7.5-7.5'),
    chevR: I('m8.25 4.5 7.5 7.5-7.5 7.5'),
    arrowL: I('M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18'),
    star: I('M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z'),
    truck: I('M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.447-1.055-.99-1.1a48.954 48.954 0 0 0-10.199 0 1.1 1.1 0 0 0-.99 1.1v7.192m16.5-4.613v3.618'),
    shield: I('M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-.695-8.695-2.372Z'),
    phone: I('M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z'),
    mail: I('M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75'),
    pin: I('M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z m19.5 10.5c0 7.455-6 12-7.5 12S4.5 17.955 4.5 10.5a7.5 7.5 0 1 1 15 0Z'),
    plus: I('M12 4.5v15m7.5-7.5h-15'),
    minus: I('M19.5 12h-15'),
    trash: I('m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'),
    check: I('m4.5 12.75 6 6 9-13.5'),
    checkC: I('M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'),
    clock: I('M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'),
    card: I('M2.25 8.25h19.5m-19.5 3.75h19.5M3.75 15.75h16.5a1.5 1.5 0 0 1 1.5 1.5v2.25a1.5 1.5 0 0 1-1.5 1.5H3.75a1.5 1.5 0 0 1-1.5-1.5V17.25a1.5 1.5 0 0 1 1.5-1.5Z m3-8.25h10.5a1.5 1.5 0 0 1 1.5 1.5v1.5H4.5v-1.5A1.5 1.5 0 0 1 6 7.5Z'),
    heart: I('M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z'),
    insta: I('M7.5 3.75h9A3.75 3.75 0 0 1 20.25 7.5v9a3.75 3.75 0 0 1-3.75 3.75h-9A3.75 3.75 0 0 1 3.75 16.5v-9A3.75 3.75 0 0 1 7.5 3.75Z M16.5 7.5h.008v.008H16.5V7.5Z m12 6a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z'),
    telegram: I('m21.75 3.75-18 8.25 5.25 2.25m12.75-10.5v.75m-12.75 9.75 1.5 7.5m-1.5-7.5 3.75-1.875m-2.25 9.375 3.75-3.375m0 0 6.75 3.75 4.5-18m0 0v.75'),
    whatsapp: I('M12 20.25a8.25 8.25 0 1 0 0-16.5 8.25 8.25 0 0 0 0 16.5Z M9.75 9.75c0 2.5 2.75 4.5 5.25 4.5.75 0 1.5-.5 1.5-1.25l-2.25-.75-1.125 1.125c-1.125-.5-2.25-1.625-2.75-2.75L11.25 9l-.75-2.25C9.75 6 9 6.5 9 7.25c0 .75.25 1.5.75 2.5Z'),
    home: I('m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75'),
    grid: I('M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z'),
    logout: I('M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9'),
    pkg: I('m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9'),
    filter: I('M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818v-1.044c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z'),
    tag: I('M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z m6 6h.008v.008H15.568V6Z'),
    calendar: I('M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5'),
    ruler: I('m3.75 11.25 7.5-7.5 7.5 7.5-7.5 7.5-7.5-7.5Z m7.5 0 2.25-2.25m-4.5 4.5 2.25-2.25m4.5 4.5 2.25-2.25'),
    eye: I('M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z m15 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'),
    ruler2: I('M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM8.25 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM8.25 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM8.25 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM15.75 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM15.75 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM15.75 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z'),
    award: I('M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 0 10.5v1.163c0 .938.655 1.75 1.56 1.936l.49.098M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.5A.75.75 0 0 1 6 1.75h12a.75.75 0 0 1 .75.75v1.736m0 0c.982.143 1.954.317 2.916.52A6.003 6.003 0 0 1 24 10.5v1.163c0 .938-.655 1.75-1.56 1.936l-.49.098m0 0h-6.5'),
    chat: I('M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3.75 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3.75 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z m1.5 8.25h-12A2.25 2.25 0 0 1 3.75 18v-9A2.25 2.25 0 0 1 6 6.75h12A2.25 2.25 0 0 1 20.25 9v6.194a2.25 2.25 0 0 1-.645 1.584l-2.22 2.22a2.25 2.25 0 0 1-1.585.657Z'),
};
const icon = (name, cls = 'w-5 h-5') => (ICONS[name] || '').replace('ICONCLS', cls);

const Components = {

    /* پر کردن <span data-icon="name"> در کل صفحه */
    fillIcons(root = document) {
        root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon, el.dataset.iconCls || 'w-5 h-5'); });
    },

    /* ---------- لوگو ---------- */
    logo() {
        return `<a href="index.html" class="flex items-center gap-3 shrink-0" aria-label="گالری پرده بهار">
      <svg viewBox="0 0 48 48" class="w-10 h-10">
        <rect width="48" height="48" rx="10" fill="#0e2d23"/>
        <path d="M11 15c4.3 4 7.7 4 12 0s7.7-4 12 0" stroke="#b39055" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M11 24c4.3 4 7.7 4 12 0s7.7-4 12 0" stroke="#d9bd78" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M11 33c4.3 4 7.7 4 12 0s7.7-4 12 0" stroke="#b39055" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </svg>
      <span class="leading-tight">
        <span class="block text-lg font-extrabold text-forest-900">گالری پرده بهار</span>
        <span class="block text-[.62rem] tracking-[.35em] text-gold-600">BAHAR CURTAIN GALLERY</span>
      </span>
    </a>`;
    },

    /* ---------- مگامنو: از CATEGORIES ساخته می‌شود (داینامیک) ---------- */
    megaPanel() {
        const cols = CATEGORIES.map(c => `
      <div class="min-w-[9rem]">
        <a href="shop.html?cat=${c.slug}" class="block font-bold text-forest-900 text-sm mb-3 link-underline">${c.title}</a>
        <ul class="space-y-2">
          ${c.items.map(s => `<li><a href="shop.html?cat=${c.slug}&sub=${encodeURIComponent(s)}" class="text-[13px] text-forest-700/80 hover:text-gold-600 transition-colors">${s}</a></li>`).join('')}
        </ul>
      </div>`).join('');
        return `<div id="megaPanel" class="mega-panel absolute top-full inset-x-0 bg-white border-t border-cream-200 shadow-soft">
      <div class="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap gap-x-10 gap-y-8" dir="rtl">${cols}</div>
    </div>`;
    },

    header() {
        const navLinks = [
            { href: 'index.html', title: 'خانه' },
            { href: 'shop.html', title: 'فروشگاه', mega: true },
            { href: 'about.html', title: 'درباره ما' },
            { href: 'blog.html', title: 'بلاگ' },
            { href: 'contact.html', title: 'تماس با ما' },
        ];
        return `
    <header class="sticky top-0 z-50 bg-cream-100/95 backdrop-blur border-b border-cream-200">
      <div class="border-b border-cream-200/80">
        <div class="max-w-site mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[.7rem] text-forest-700/80">
          <p>ارسال رایگان برای سفارش‌های بالای ۵٬۰۰۰٬۰۰۰ تومان</p>
          <a href="tel:02122334455" class="flex items-center gap-1.5 hover:text-gold-600 transition-colors"><span data-icon="phone" data-icon-cls="w-3.5 h-3.5"></span>۰۲۱-۲۲۳۳۴۴۵۵</a>
        </div>
      </div>
      <div class="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-20 flex items-center justify-between gap-4">
          ${Components.logo()}
          <!-- جستجوی دسکتاپ -->
          <div class="hidden md:block flex-1 max-w-md relative" dir="rtl">
            <div class="flex items-center border border-cream-300 bg-white focus-within:border-gold-500 transition-colors">
              <span class="pr-3.5 text-forest-700/50" data-icon="search" data-icon-cls="w-4.5 h-4.5 w-5 h-5"></span>
              <input type="text" data-search placeholder="جستجو در بیش از ۲۴ مدل پرده…" autocomplete="off"
                class="w-full bg-transparent py-2.5 pr-2.5 pl-3 text-sm placeholder:text-forest-700/40 focus:outline-none">
            </div>
            <div data-search-results class="hidden absolute top-full inset-x-0 mt-2 bg-white border border-cream-200 shadow-soft z-40 max-h-96 overflow-y-auto no-scrollbar"></div>
          </div>
          <div class="flex items-center gap-1 sm:gap-2">
            <button class="md:hidden p-2.5 text-forest-800 hover:text-gold-600" data-open="search" aria-label="جستجو">${icon('search', 'w-6 h-6')}</button>
            <div class="relative" data-user-menu>
              <button class="p-2.5 text-forest-800 hover:text-gold-600 transition-colors" aria-label="حساب کاربری">${icon('user', 'w-6 h-6')}</button>
              <div class="hidden absolute top-full left-0 mt-1 w-52 bg-white border border-cream-200 shadow-soft py-2 text-sm" data-user-dropdown>
                <a href="dashboard.html" class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-cream-100"><span data-icon="user" data-icon-cls="w-4 h-4"></span>پیشخوان کاربری</a>
                <a href="login.html" class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-cream-100"><span data-icon="chevL" data-icon-cls="w-4 h-4"></span>ورود / ثبت‌نام</a>
                <a href="dashboard.html" class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-cream-100"><span data-icon="pkg" data-icon-cls="w-4 h-4"></span>پیگیری سفارش</a>
              </div>
            </div>
            <button class="relative p-2.5 text-forest-800 hover:text-gold-600 transition-colors" data-open="cart" aria-label="سبد خرید">
              ${icon('bag', 'w-6 h-6')}
              <span data-cart-badge class="hidden absolute top-0.5 left-0.5 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-gold-500 text-white text-[.65rem] leading-[1.15rem] font-bold tabular">۰</span>
            </button>
            <button class="lg:hidden p-2.5 text-forest-800" data-open="menu" aria-label="منو">${icon('menu', 'w-6 h-6')}</button>
          </div>
        </div>
      </div>
      <!-- ناوبری دسکتاپ + مگامنو -->
      <nav class="hidden lg:block border-t border-cream-200/70 relative">
        <div class="max-w-site mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-8 h-12 text-sm font-semibold">
          ${navLinks.map(l => `
            <a href="${l.href}" ${l.mega ? 'data-mega-trigger' : ''} class="relative py-1 text-forest-800 hover:text-gold-600 transition-colors link-underline">${l.title}</a>`).join('')}
          <a href="product.html?id=13" class="mr-auto flex items-center gap-2 text-gold-600">
            <span data-icon="sparkle" data-icon-cls="w-4 h-4"></span>مجموعه‌ی پرده‌های برقی هوشمند
          </a>
        </div>
        ${Components.megaPanel()}
      </nav>
    </header>`;
    },

    footer() {
        const year = new Date().toLocaleDateString('fa-IR', { year: 'numeric' });
        return `
    <footer class="bg-forest-950 text-cream-100/75 mt-24">
      <div class="max-w-site mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div class="[&_span]:!text-cream-100 [&_svg]:!w-12 [&_svg]:!h-12 [&_span.block]:text-cream-100">${Components.logo()}</div>
            <p class="mt-5 text-sm leading-7 max-w-xs">از سال ۱۳۸۶، دوختِ نور برای خانه‌های ایران. کارگاه دوخت اختصاصی، مشاوره‌ی حضوری و آنلاین، و نصب تخصصی در تهران و شهرستان‌ها.</p>
            <div class="flex gap-3 mt-6">
              ${['insta', 'telegram', 'whatsapp'].map(s => `<a href="#" aria-label="${s}" class="w-10 h-10 border border-cream-100/20 flex items-center justify-center hover:border-gold-500 hover:text-gold-400 transition-colors">${icon(s, 'w-5 h-5')}</a>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="text-cream-100 font-bold text-sm tracking-wide mb-5">دسترسی سریع</h4>
            <ul class="space-y-3 text-sm">
              ${[['about.html', 'درباره ما'], ['contact.html', 'تماس با ما'], ['blog.html', 'بلاگ'], ['shop.html', 'فروشگاه'], ['login.html', 'ورود / ثبت‌نام']].map(([h, t]) => `<li><a href="${h}" class="hover:text-gold-400 transition-colors">${t}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="text-cream-100 font-bold text-sm tracking-wide mb-5">دسته‌بندی‌ها</h4>
            <ul class="space-y-3 text-sm">
              ${CATEGORIES.slice(0, 6).map(c => `<li><a href="shop.html?cat=${c.slug}" class="hover:text-gold-400 transition-colors">${c.title}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="text-cream-100 font-bold text-sm tracking-wide mb-5">خبرنامه‌ی بهار</h4>
            <p class="text-sm leading-7 mb-4">اولین خریدتان با کد تخفیف <b class="text-gold-400">BAHAR10</b> ٪۱۰ ارزان‌تر می‌شود. ایمیلتان را بگذارید:</p>
            <form data-newsletter class="flex border border-cream-100/20 focus-within:border-gold-500 transition-colors" novalidate>
              <input type="email" required placeholder="ایمیل شما" dir="ltr" class="flex-1 bg-transparent px-3 py-2.5 text-sm placeholder:text-cream-100/35 focus:outline-none text-left">
              <button type="submit" class="px-4 bg-gold-500 text-white text-sm font-bold hover:bg-gold-400 transition-colors">عضویت</button>
            </form>
          </div>
        </div>
        <div class="border-t border-cream-100/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <!-- نماد اعتماد (پلیس‌فایل جایگزین شود) -->
            <div class="w-16 h-16 border border-cream-100/20 flex flex-col items-center justify-center text-cream-100/50 text-[.55rem] leading-tight">
              <span data-icon="shield" data-icon-cls="w-6 h-6 mb-1"></span>نماد اعتماد<br>الکترونیکی
            </div>
            <div class="flex gap-2">
              ${['زرین‌پال', 'سامان', 'ملت', 'پارسیان'].map(b => `<span class="w-[4.7rem] h-8 border border-cream-100/15 flex items-center justify-center text-[.6rem] text-cream-100/50">${b}</span>`).join('')}
            </div>
          </div>
          <p class="text-xs text-cream-100/40">© ${year} گالری پرده بهار — تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>`;
    },

    cartDrawer() {
        return `
    <aside id="cartDrawer" class="drawer drawer-left fixed top-0 bottom-0 left-0 w-[23rem] max-w-[92vw] bg-white z-[80] flex flex-col" dir="rtl" aria-label="سبد خرید">
      <div class="flex items-center justify-between px-5 py-4 border-b border-cream-200">
        <h3 class="font-extrabold text-forest-900 flex items-center gap-2"><span data-icon="bag" data-icon-cls="w-5 h-5 text-gold-600"></span>سبد خرید</h3>
        <button data-close class="p-2 text-forest-700 hover:text-gold-600" aria-label="بستن">${icon('x', 'w-5 h-5')}</button>
      </div>
      <div id="cartDrawerBody" class="flex-1 overflow-y-auto p-5"></div>
      <div id="cartDrawerFooter" class="border-t border-cream-200 p-5 space-y-3"></div>
    </aside>`;
    },

    mobileMenu() {
        const cats = CATEGORIES.map(c => `
      <div class="border-b border-cream-200" data-acc>
        <button class="w-full flex items-center justify-between py-4 font-bold text-forest-900" data-acc-btn>
          <span class="flex items-center gap-2 text-sm">${icon('grid', 'w-4 h-4 text-gold-600')}${c.title}</span>${icon('chevD', 'w-4 h-4')}
        </button>
        <div class="hidden pb-4 pr-6 space-y-2.5" data-acc-body>
          ${c.items.map(s => `<a href="shop.html?cat=${c.slug}&sub=${encodeURIComponent(s)}" class="block text-sm text-forest-700/80 py-1">${s} ${c.title.replace('پرده ', '')}</a>`).join('')}
          <a href="shop.html?cat=${c.slug}" class="block text-sm text-gold-600 font-bold py-1">مشاهده همه‌ی ${c.title} ←</a>
        </div>
      </div>`).join('');
        return `
    <aside id="mobileMenu" class="drawer drawer-right fixed top-0 bottom-0 right-0 w-[19rem] max-w-[85vw] bg-white z-[80] flex flex-col" dir="rtl" aria-label="منو">
      <div class="flex items-center justify-between px-5 py-4 border-b border-cream-200">
        <div class="[&_svg]:!w-9 [&_svg]:!h-9">${Components.logo()}</div>
        <button data-close class="p-2 text-forest-700 hover:text-gold-600" aria-label="بستن">${icon('x', 'w-5 h-5')}</button>
      </div>
      <nav class="flex-1 overflow-y-auto px-5 py-4">
        <a href="index.html" class="flex items-center gap-2.5 py-3.5 font-bold text-forest-900 text-sm border-b border-cream-200">${icon('home', 'w-4.5 h-4.5 w-5 h-5 text-gold-600')}خانه</a>
        <a href="shop.html" class="flex items-center gap-2.5 py-3.5 font-bold text-forest-900 text-sm border-b border-cream-200">${icon('grid', 'w-5 h-5 text-gold-600')}همه‌ی محصولات</a>
        <p class="text-[.65rem] tracking-[.3em] text-gold-600 font-bold mt-6 mb-2">دسته‌بندی‌ها</p>
        ${cats}
        <a href="about.html" class="flex items-center gap-2.5 py-3.5 font-bold text-forest-900 text-sm border-b border-cream-200">${icon('award', 'w-5 h-5 text-gold-600')}درباره ما</a>
        <a href="blog.html" class="flex items-center gap-2.5 py-3.5 font-bold text-forest-900 text-sm border-b border-cream-200">${icon('chat', 'w-5 h-5 text-gold-600')}بلاگ</a>
        <a href="contact.html" class="flex items-center gap-2.5 py-3.5 font-bold text-forest-900 text-sm">${icon('phone', 'w-5 h-5 text-gold-600')}تماس با ما</a>
      </nav>
      <div class="p-5 border-t border-cream-200">
        <a href="login.html" class="block w-full text-center py-3 bg-forest-900 text-cream-100 font-bold text-sm hover:bg-forest-800 transition-colors">ورود / ثبت‌نام</a>
      </div>
    </aside>`;
    },

    searchOverlay() {
        return `
    <div id="searchOverlay" class="fixed inset-0 z-[90] bg-forest-950/95 hidden items-start justify-center pt-24 px-4" dir="rtl">
      <div class="w-full max-w-xl">
        <div class="flex items-center border border-gold-500/50 bg-transparent focus-within:border-gold-400 transition-colors">
          <span class="pr-4 text-cream-100/60">${icon('search', 'w-5 h-5')}</span>
          <input type="text" data-search placeholder="نام محصول یا دسته‌بندی…" autocomplete="off" autofocus
            class="w-full bg-transparent py-3.5 pr-3 pl-3 text-cream-100 placeholder:text-cream-100/35 focus:outline-none">
          <button data-close class="pl-4 text-cream-100/60 hover:text-gold-400">${icon('x', 'w-5 h-5')}</button>
        </div>
        <div data-search-results class="mt-3 bg-white max-h-[50vh] overflow-y-auto no-scrollbar"></div>
        <p class="text-center text-cream-100/40 text-xs mt-6">برای بستن، کلید Esc را فشار دهید</p>
      </div>
    </div>`;
    },

    mobileNav() {
        return `
    <nav class="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-cream-200 md:hidden flex" dir="rtl" aria-label="ناوبری موبایل">
      ${[
                { href: 'index.html', ic: 'home', t: 'خانه' },
                { href: 'shop.html', ic: 'grid', t: 'فروشگاه' },
                { href: '#', ic: 'bag', t: 'سبد', attr: 'data-open="cart"' },
                { href: 'dashboard.html', ic: 'user', t: 'پیشخوان' },
                { href: 'contact.html', ic: 'phone', t: 'تماس' },
            ].map(i => `
        <a href="${i.href}" ${i.attr || ''} class="flex-1 flex flex-col items-center gap-1 py-2.5 text-[.65rem] text-forest-700 relative">
          ${icon(i.ic, 'w-5 h-5')}${i.t}
          <span data-cart-badge class="hidden absolute top-1 left-1/2 -translate-x-[1.4rem] min-w-[1.1rem] h-[1.1rem] px-1 rounded-full bg-gold-500 text-white text-[.6rem] leading-[1.1rem] font-bold text-center tabular">۰</span>
        </a>`).join('')}
    </nav>`;
    },

    /* ---------- کارت محصول (استفاده در همه‌ی کاروسل‌ها/گریدها) ---------- */
    productCard(p, opts = {}) {
        const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
        return `
    <article class="product-card group bg-white border border-cream-200 hover:shadow-soft hover:border-gold-300 transition-all duration-500 ${opts.list ? 'flex gap-5' : ''}">
      <a href="product.html?id=${p.id}" class="relative block overflow-hidden ${opts.list ? 'w-40 sm:w-52 shrink-0 aspect-square' : 'aspect-[4/5]'}">
        <img src="${p.image}" alt="${p.title}" loading="lazy" class="card-img w-full h-full object-cover">
        <span class="absolute top-3 right-3 flex flex-col items-start gap-1.5">
          ${p.isNew ? '<span class="badge">جدید</span>' : ''}
          ${off ? `<span class="badge badge--gold">٪${faNum(off)} تخفیف</span>` : ''}
        </span>
      </a>
      <button class="quick-add" data-add="${p.id}" aria-label="افزودن ${p.title} به سبد">${icon('bag', 'w-4.5 h-4.5 w-5 h-5')}</button>
      <div class="p-4 sm:p-5 ${opts.list ? 'flex-1 flex flex-col' : ''}">
        <span class="text-[.68rem] tracking-wide text-gold-600 font-semibold">${catTitle(p.cat)}${p.sub !== '—' ? ' · ' + p.sub : ''}</span>
        <h3 class="mt-1.5 font-bold text-forest-900 leading-7 text-[.95rem]">
          <a href="product.html?id=${p.id}" class="link-underline">${p.title}</a>
        </h3>
        <div class="flex items-center gap-1 mt-2 text-gold-500">
          ${Components.stars(p.rating)}
          <span class="text-[.7rem] text-forest-700/60 mr-1 tabular">(${faNum(p.sold)} فروش)</span>
        </div>
        <div class="mt-3 flex items-baseline gap-2 flex-wrap">
          <span class="font-extrabold text-forest-900 tabular">${money(p.price)}</span>
          ${p.oldPrice ? `<del class="text-xs text-forest-700/40 tabular">${money(p.oldPrice)}</del>` : ''}
        </div>
        ${opts.list ? `<p class="hidden sm:block text-sm text-forest-700/70 leading-7 mt-2 line-clamp-2">دوخت اختصاصی به اندازه‌ی پنجره‌ی شما، با پارچه‌ی درجه‌یک و گارانتی دو سال رخت‌کردگی و رنگ.</p>` : ''}
      </div>
    </article>`;
    },

    stars(r) {
        let out = '';
        for (let i = 1; i <= 5; i++) {
            out += `<svg class="w-3.5 h-3.5 ${i <= Math.round(r) ? 'fill-current' : 'fill-none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.2"><path d="M11.48 3.5a.56.56 0 0 1 1.04 0l2.12 5.11a.56.56 0 0 0 .48.35l5.51.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 0 0-.18.56l1.28 5.38a.56.56 0 0 1-.84.61l-4.72-2.88a.56.56 0 0 0-.59 0l-4.72 2.88a.56.56 0 0 1-.84-.61l1.28-5.38a.56.56 0 0 0-.18-.56l-4.2-3.6a.56.56 0 0 1 .32-.99l5.51-.44a.56.56 0 0 0 .48-.35L11.48 3.5Z"/></svg>`;
        }
        return out;
    },

    breadcrumb(items) {
        return `<nav class="max-w-site mx-auto px-4 sm:px-6 lg:px-8 pt-8" dir="rtl" aria-label="مسیر">
      <ol class="flex flex-wrap items-center gap-2 text-xs text-forest-700/60">
        <li><a href="index.html" class="hover:text-gold-600">خانه</a></li>
        ${items.map((it, i) => `
          <li class="flex items-center gap-2">
            <span class="text-gold-500">${icon('chevL', 'w-3 h-3')}</span>
            ${i === items.length - 1 ? `<span class="text-forest-900 font-semibold">${it.t}</span>` : `<a href="${it.h}" class="hover:text-gold-600">${it.t}</a>`}
          </li>`).join('')}
      </ol>
    </nav>`;
    },

    /* رندر همه‌ی [data-component]ها */
    mountAll() {
        const map = {
            'header': Components.header, 'footer': Components.footer,
            'cart-drawer': Components.cartDrawer, 'mobile-menu': Components.mobileMenu,
            'search-overlay': Components.searchOverlay, 'mobile-nav': Components.mobileNav,
        };
        document.querySelectorAll('[data-component]').forEach(el => {
            const fn = map[el.dataset.component]; if (fn) el.innerHTML = fn();
        });
        Components.fillIcons(document);
    },
};