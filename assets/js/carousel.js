/* ============================================================
   carousel.js — کاروسل سبک بر پایه‌ی scroll-snap
   ساختار HTML:
   <div data-carousel>
     <div data-carousel-track class="no-scrollbar flex gap-5 overflow-x-auto ...">کارت‌ها</div>
     <button data-carousel-prev></button> <button data-carousel-next></button>
   </div>
   ============================================================ */
const Carousels = {
    init(root = document) {
        root.querySelectorAll('[data-carousel]').forEach(c => {
            const track = c.querySelector('[data-carousel-track]');
            const prev = c.querySelector('[data-carousel-prev]');
            const next = c.querySelector('[data-carousel-next]');
            if (!track || !prev || !next) return;
            const step = () => Math.max(track.clientWidth * 0.85, 260);
            /* در RTL محتوای «بعدی» سمت چپ است؛ اسکرول با مقادیر منفی جلو می‌رود */
            const rtl = getComputedStyle(track).direction === 'rtl';
            next.addEventListener('click', () => track.scrollBy({ left: (rtl ? -1 : 1) * step(), behavior: 'smooth' }));
            prev.addEventListener('click', () => track.scrollBy({ left: (rtl ? 1 : -1) * step(), behavior: 'smooth' }));
        });
    },
};