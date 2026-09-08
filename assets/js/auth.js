/* ============================================================
   auth.js — ورود دو مرحله‌ای (OTP) + ثبت‌نام + قدرت رمز
   در نسخه‌ی واقعی: submit ⇐ درخواست AJAX به endpoint لاراول
   ============================================================ */
const AuthPage = {
    otpMode: true, timer: 119,

    init() {
        /* ---- ورود: جابجایی رمز/OTP ---- */
        const s1 = document.getElementById('loginStep1');
        if (s1) {
            document.getElementById('togglePwd').addEventListener('click', () => {
                this.otpMode = !this.otpMode;
                document.getElementById('pwdWrap').classList.toggle('hidden', this.otpMode);
                document.getElementById('s1Label').textContent = this.otpMode ? 'دریافت کد تأیید' : 'ورود به حساب';
                document.getElementById('togglePwd').textContent = this.otpMode ? 'ورود با رمز عبور' : 'ورود با کد پیامکی';
            });
            s1.addEventListener('submit', e => {
                e.preventDefault();
                const phone = document.getElementById('phoneInput');
                if (!this.validField(phone)) return;
                if (this.otpMode) {
                    document.getElementById('phoneEcho').textContent = phone.value;
                    s1.classList.add('hidden');
                    document.getElementById('loginStep2').classList.remove('hidden');
                    this.startTimer();
                    this.bindOtp();
                    UI.toast('کد تأیید پیامک شد (دمو: هر عددی)');
                } else location.href = 'dashboard.html';
            });
            document.getElementById('editPhone').addEventListener('click', () => {
                document.getElementById('loginStep2').classList.add('hidden');
                s1.classList.remove('hidden'); clearInterval(this._t);
            });
        }

        /* ---- ثبت‌نام ---- */
        const reg = document.querySelector('[data-validate]');
        if (reg && document.getElementById('regPwd')) {
            const pwd = document.getElementById('regPwd');
            pwd.addEventListener('input', () => {
                const v = pwd.value, score = (v.length >= 8) + (/[A-Za-zآ-ی]/.test(v) && /\d/.test(v)) + (/[!@#$%^&*]/.test(v) && v.length >= 10);
                const colors = ['#d3a3a3', '#e3d6bc', '#b39055'];
                document.querySelectorAll('#pwdBars span').forEach((b, i) => { b.style.background = i < score ? colors[Math.max(0, score - 1)] : '#e3d6bc'; });
            });
            document.getElementById('pwdEye').addEventListener('click', () => { pwd.type = pwd.type === 'password' ? 'text' : 'password'; });
        }
    },

    validField(input) {
        const err = input.parentElement.querySelector('[data-err]');
        let ok = true, msg = '';
        if (input.dataset.req && !input.value.trim()) { ok = false; msg = `${input.dataset.req} را وارد کنید.`; }
        else if (input.dataset.phone && !/^(\+98|0)?9\d{9}$/.test(input.value.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))) { ok = false; msg = 'شماره‌ی موبایل معتبر نیست.'; }
        if (err) { err.textContent = msg; err.classList.toggle('hidden', ok); }
        return ok;
    },

    bindOtp() {
        const boxes = [...document.querySelectorAll('#otpBoxes input')];
        boxes.forEach((b, i) => {
            b.addEventListener('input', () => {
                b.value = b.value.replace(/\D/g, '۰۱۲۳۴۵۶۷۸۹'.includes(b.value) ? b.value : b.value.replace(/[^\d]/g, ''));
                if (b.value && boxes[i + 1]) boxes[i + 1].focus();
            });
            b.addEventListener('keydown', e => { if (e.key === 'Backspace' && !b.value && boxes[i - 1]) boxes[i - 1].focus(); });
        });
        document.getElementById('loginStep2').addEventListener('submit', e => {
            e.preventDefault();
            if (boxes.some(b => !b.value)) return UI.toast('کد ۵ رقمی را کامل وارد کنید', false);
            location.href = 'dashboard.html';
        });
    },

    startTimer() {
        clearInterval(this._t); this.timer = 119;
        const tick = () => {
            const m = String(Math.floor(this.timer / 60)).padStart(2, '0'), s = String(this.timer % 60).padStart(2, '0');
            document.getElementById('resendTimer').textContent = faNum(m) + ':' + faNum(s);
            if (this.timer-- <= 0) { clearInterval(this._t); document.getElementById('resendTimer').parentElement.innerHTML = '<button type="button" id="resend" class="text-gold-600 font-bold link-underline">ارسال مجدد کد</button>'; }
        };
        tick(); this._t = setInterval(tick, 1000);
    },
};