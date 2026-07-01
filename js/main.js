// ===== 현재 연도 자동 표시 =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 다크/라이트 테마 토글 (다크 기본) =====
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {
  const isLight = root.getAttribute("data-theme") === "light";
  const next = isLight ? "dark" : "light";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

function applyTheme(theme) {
  if (theme === "light") {
    root.setAttribute("data-theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    root.removeAttribute("data-theme");
    themeToggle.textContent = "☀️";
  }
}

// ===== 스크롤 시 헤더 테두리 표시 =====
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== 스크롤 시 섹션 등장 애니메이션 =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".section, .hero__content").forEach((el) => {
  observer.observe(el);
});
