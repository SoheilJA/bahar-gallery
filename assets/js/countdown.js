/* شمارش معکوس تخفیف — مهلت دمو: ۴۸ ساعت که در localStorage ثابت می‌ماند */
const Countdown = {
    KEY: 'bahar_deal_end',
    end() {
        let e = +localStorage.getItem(this.KEY);
        if (!e || e < Date.now()) { e = Date.now() + 48 * 3600 * 1000; localStorage.setItem(this.KEY, e); }
        return e;
    },
    init() {
        const box = document.querySelector('[data-countdown]');
        if (!box) return;
        const cells = {};
        ['d', 'h', 'm', 's'].forEach(k => cells[k] = box.querySelector(`[data-cd="${k}"]`));
        const tick = () => {
            let diff = Math.max(0, this.end() - Date.now()) / 1000;
            const d = Math.floor(diff / 86400); diff %= 86400;
            const h = Math.floor(diff / 3600); diff %= 3600;
            const m = Math.floor(diff / 60);
            const s = Math.floor(diff % 60);
            cells.d.textContent = faNum(d); cells.h.textContent = faNum(String(h).padStart(2, '0'));
            cells.m.textContent = faNum(String(m).padStart(2, '0')); cells.s.textContent = faNum(String(s).padStart(2, '0'));
        };
        tick(); setInterval(tick, 1000);
    },
};