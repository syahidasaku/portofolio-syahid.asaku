const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navMenu.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});

// DARK MODE - VERSI PALING GAMPANG, TANPA LOCALSTORAGE BIAR GAK ERROR
const darkToggle = document.getElementById("darkToggle");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    if (isDark) {
      darkToggle.textContent = "☀️ Light";
    } else {
      darkToggle.textContent = "🌙 Dark";
    }
  });
}

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.replace("fa-xmark", "fa-bars");
  });
});
