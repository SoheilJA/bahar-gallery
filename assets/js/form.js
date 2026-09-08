/* ============================================================
   form.js — اعتبارسنجی سبک فرم‌های عمومی [data-validate]
   (خبرنامه، تماس با ما، آدرس‌ها، پروفایل، ثبت نظر و…)
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-validate], form[data-newsletter]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll('[data-req]').forEach(inp => {
        const err = inp.parentElement.querySelector('[data-err]') || inp.closest('label')?.querySelector('[data-err]');
        let bad = !inp.value.trim();
        if (inp.dataset.minlen && inp.value.trim().length < +inp.dataset.minlen) bad = true;
        if (inp.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) bad = true;
        if (err) { err.textContent = bad ? `${inp.dataset.req} به‌درستی وارد نشده است.` : ''; err.classList.toggle('hidden', !bad); }
        if (bad) ok = false;
      });
      const chk = form.querySelector('[data-req-check]');
      if (chk) { const err = chk.closest('label')?.querySelector('[data-err]'); if (!chk.checked) { ok = false; if (err) { err.textContent = 'برای ادامه باید بپذیرید.'; err.classList.remove('hidden'); } } else if (err) err.classList.add('hidden'); }
      if (ok) { form.reset(); UI.toast(form.dataset.newsletter ? 'به خبرنامه‌ی بهار خوش آمدید؛ ایمیل تأیید فرستاده شد.' : 'با موفقیت ثبت شد'); }
    });
  });
});