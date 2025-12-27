/* ===============================
   SMOOTH SCROLL NAVIGATION
================================ */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});


/* ===============================
   SCROLL REVEAL ANIMATION
================================ */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach(el => revealObserver.observe(el));


/* ===============================
   THEME SYSTEM (AUTO / LIGHT / DARK)
================================ */

const themeBtn = document.getElementById("themeBtn");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

let theme = localStorage.getItem("theme") || "auto";

function applyTheme() {
  document.body.classList.remove("light", "dark");

  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "🌙";
  } 
  else if (theme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☀️";
  } 
  else {
    // AUTO MODE
    if (prefersDark.matches) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.add("light");
    }
    themeBtn.textContent = "🖥️";
  }
}

themeBtn.addEventListener("click", () => {
  theme = theme === "auto" ? "light" : theme === "light" ? "dark" : "auto";
  localStorage.setItem("theme", theme);
  applyTheme();
});

// React to system theme change (AUTO only)
prefersDark.addEventListener("change", () => {
  if (theme === "auto") applyTheme();
});

// Initial load
applyTheme();
