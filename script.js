// Theme Toggle Logic
const themeBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const modeIcon = document.querySelector(".mode-icon");

themeBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    if (currentTheme === "dark") {
        htmlElement.setAttribute("data-theme", "light");
        modeIcon.textContent = "☀️";
    } else {
        htmlElement.setAttribute("data-theme", "dark");
        modeIcon.textContent = "🌙";
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});





const menuToggle = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

// Open/Close Menu
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
});

// Close menu when a link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
    });
});