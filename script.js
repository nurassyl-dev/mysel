// script.js

// 1) Авто-год в футере
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2) Бургер-меню (мобилка)
const toggleBtn = document.querySelector(".nav__toggle");
const navList = document.getElementById("navList");

if (toggleBtn && navList) {
  toggleBtn.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Закрывать меню при клике на ссылку
  navList.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    navList.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
  });

  // Закрывать меню при клике вне области
  document.addEventListener("click", (e) => {
    const isClickInside =
      navList.contains(e.target) || toggleBtn.contains(e.target);
    if (!isClickInside) {
      navList.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// 3) Плавная прокрутка по якорям
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href.length < 2) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// 4) "Форма-заглушка" (показывает красивое сообщение)
const form = document.getElementById("contactForm");
const hint = document.getElementById("formHint");

if (form && hint) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();

    hint.textContent = name
      ? `Спасибо, ${name}! Сообщение сохранено (пока это демо-форма).`
      : "Спасибо! Сообщение сохранено (пока это демо-форма).";

    // Можно очистить форму
    form.reset();

    // Через 6 секунд убрать подсказку
    window.clearTimeout(window.__hintTimer);
    window.__hintTimer = window.setTimeout(() => {
      hint.textContent = "";
    }, 6000);
  });
}

// 5) Небольшой эффект: подсветка активной секции в меню (по скроллу)
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll(".nav__link"));

function setActiveLink(id) {
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("is-active", href === `#${id}`);
  });
}

if (sections.length && navLinks.length) {
  const obs = new IntersectionObserver(
    (entries) => {
      // берём самую “видимую” секцию
      const visible = entries
        .filter((x) => x.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) setActiveLink(visible.target.id);
    },
    {
      root: null,
      threshold: [0.15, 0.25, 0.35, 0.5, 0.65],
    }
  );

  sections.forEach((s) => obs.observe(s));
}
