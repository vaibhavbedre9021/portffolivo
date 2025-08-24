// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Update year in footer
document.getElementById("year").textContent = new Date().getFullYear();
