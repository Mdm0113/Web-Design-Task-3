/* ================================
   1. LIGHT / DARK MODE TOGGLE
================================ */

const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.setAttribute("aria-pressed", isDark);
    themeBtn.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";

    // Save preference
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Load saved mode
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀ Light Mode";
    themeBtn.setAttribute("aria-pressed", true);
}


/* ================================
   2. MODAL IMAGE ZOOM
================================ */

const modal = document.getElementById("imageModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    closeModal.focus();
});

closeModal.addEventListener("click", closePopup);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closePopup();
});

// Close by ESC key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePopup();
});

function closePopup() {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
    openModal.focus();
}


/* ================================
   3. SKILL FILTER (LIVE SEARCH)
================================ */

const skillInput = document.getElementById("skillFilter");
const skills = document.querySelectorAll(".skill-item");
const liveRegion = document.getElementById("liveRegion");

skillInput.addEventListener("input", () => {
    const query = skillInput.value.toLowerCase();
    let visibleCount = 0;

    skills.forEach(skill => {
        if (skill.textContent.toLowerCase().includes(query)) {
            skill.style.display = "list-item";
            visibleCount++;
        } else {
            skill.style.display = "none";
        }
    });

    liveRegion.textContent = `${visibleCount} skills match your search.`;
});
