// Smooth scroll for internal links
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// IntersectionObserver reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach((el) => io.observe(el));

// Form validation & fake submit
const form = document.getElementById('lead-form');
const result = document.querySelector('.form__result');
function setError(name, message) {
  const small = form.querySelector(`small.error[data-for="${name}"]`);
  if (small) small.textContent = message || '';
}
function validate() {
  let valid = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const agree = form.agree.checked;
  setError('name'); setError('email'); setError('agree');
  if (name.length < 2) { setError('name', 'الاسم قصير جداً'); valid = false; }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  if (!emailRe.test(email)) { setError('email', 'بريد غير صالح'); valid = false; }
  if (!agree) { setError('agree', 'الرجاء الموافقة للمتابعة'); valid = false; }
  return valid;
}
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    result.textContent = '';
    if (!validate()) return;

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
      ts: new Date().toISOString(),
    };

    // Fake async request
    try {
      form.querySelector('button[type="submit"]').disabled = true;
      await new Promise((res) => setTimeout(res, 900));
      console.log('Lead submitted', payload);
      result.style.color = '#7CFC9A';
      result.textContent = 'تم الإرسال بنجاح! سنعاود التواصل قريبًا.';
      form.reset();
    } catch (err) {
      result.style.color = '#ff5d6c';
      result.textContent = 'حدث خطأ غير متوقع. حاول لاحقًا.';
    } finally {
      form.querySelector('button[type="submit"]').disabled = false;
    }
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
