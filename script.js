/* ========================================
   BABDUDE TUTORIAL CENTRE - SHARED SCRIPT
   Theme Management & Common Utilities
   ======================================== */

// ===== THEME MANAGEMENT =====
class ThemeManager {
  constructor() {
    this.theme = localStorage.getItem("theme") || "light";
    this.init();
  }

  init() {
    this.applyTheme();
    this.attachListeners();
  }

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.theme);
    document.body.setAttribute("data-theme", this.theme);
    this.updateToggleIcon();
  }

  toggle() {
    this.theme = this.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", this.theme);
    this.applyTheme();
  }

  updateToggleIcon() {
    const toggles = document.querySelectorAll(".theme-toggle");
    toggles.forEach((toggle) => {
      toggle.textContent = this.theme === "light" ? "🌙" : "☀️";
      toggle.setAttribute(
        "aria-label",
        `Switch to ${this.theme === "light" ? "dark" : "light"} mode`,
      );
    });
  }

  attachListeners() {
    document.querySelectorAll(".theme-toggle").forEach((toggle) => {
      toggle.addEventListener("click", () => this.toggle());
    });
  }
}
// Video playing
const videos = document.querySelectorAll("video");

videos.forEach((video) => {
  video.addEventListener("play", () => {
    videos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});

// ===== MOBILE MENU MANAGEMENT =====
class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector(".hamburger");
    this.mobileNavMenu = document.querySelector(".mobile-nav-menu");
    this.mobileNavLinks = document.querySelector(".mobile-nav-links");
    this.init();
  }

  init() {
    if (this.hamburger && this.mobileNavMenu) {
      this.hamburger.addEventListener("click", () => this.toggle());

      // Close menu when clicking outside
      document.addEventListener("click", (e) => {
        if (!e.target.closest("nav")) {
          this.close();
        }
      });

      this.attachLinkListeners();
    }
  }

  toggle() {
    if (this.hamburger.classList.contains("active")) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.hamburger.classList.add("active");
    this.mobileNavMenu.classList.add("active");
  }

  close() {
    this.hamburger.classList.remove("active");
    this.mobileNavMenu.classList.remove("active");
  }

  attachLinkListeners() {
    if (this.mobileNavLinks) {
      this.mobileNavLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => this.close());
      });
    }
  }
}

// ===== NAVIGATION ACTIVE STATE =====
class Navigation {
  constructor() {
    this.updateActiveLink();
    this.attachScrollListener();
  }

  updateActiveLink() {
    const currentPage = this.getCurrentPage();

    // Update desktop nav links
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");

      if (
        href === `${currentPage}.html` ||
        (currentPage === "index" && href === "index.html") ||
        (currentPage === "index" && href === "./")
      ) {
        link.classList.add("active");
      }
    });

    // Update mobile nav links
    document.querySelectorAll(".mobile-nav-links a").forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");

      if (
        href === `${currentPage}.html` ||
        (currentPage === "index" && href === "index.html") ||
        (currentPage === "index" && href === "./")
      ) {
        link.classList.add("active");
      }
    });
  }

  getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split("/").pop() || "index.html";
    return filename.replace(".html", "");
  }

  attachScrollListener() {
    const navbar = document.querySelector("nav");
    if (navbar) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
      });
    }
  }
}

// ===== TOAST NOTIFICATIONS =====
class Toast {
  constructor() {
    this.container = document.getElementById("toastContainer");
    if (!this.container) {
      this.container = document.createElement("div");
      this.container.id = "toastContainer";
      this.container.className = "toast-container";
      document.body.appendChild(this.container);
    }
  }

  show(message, type = "info", duration = 3000) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toast.setAttribute("role", "alert");

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = "slideOut 0.3s ease-in";
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  success(message, duration) {
    this.show(message, "success", duration);
  }

  error(message, duration) {
    this.show(message, "error", duration);
  }

  warning(message, duration) {
    this.show(message, "warning", duration);
  }

  info(message, duration) {
    this.show(message, "info", duration);
  }
}

// ===== FORM HANDLING =====
class FormHandler {
  constructor() {
    this.toast = new Toast();
  }

  handleContactForm(formElement) {
    formElement.addEventListener("submit", (e) => {
      e.preventDefault();
      this.toast.success("Message sent successfully! We'll be in touch soon.");
      formElement.reset();
    });
  }

  handleLoginForm(formElement) {
    formElement.addEventListener("submit", (e) => {
      e.preventDefault();
      this.toast.success("Welcome back! Redirecting...");
      setTimeout(() => {
        window.location.href = "student-dashboard.html";
      }, 1500);
    });
  }

  handleRegisterForm(formElement) {
    formElement.addEventListener("submit", (e) => {
      e.preventDefault();
      this.toast.success("Account created successfully! Welcome to Babdude!");
      setTimeout(() => {
        window.location.href = "student-dashboard.html";
      }, 1500);
    });
  }
}

// ===== PROFILE DROPDOWN =====
class ProfileDropdown {
  constructor() {
    this.profileBtn = document.querySelector(".profile-btn");
    this.profileMenu = document.querySelector(".profile-menu");
    this.userRole = localStorage.getItem("userRole") || "student";
    this.init();
  }

  init() {
    if (this.profileBtn && this.profileMenu) {
      this.profileBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleMenu();
      });
      document.addEventListener("click", () => this.closeMenu());
      this.updateUserRole();
    }
  }

  toggleMenu() {
    this.profileMenu.classList.toggle("active");
  }

  closeMenu() {
    this.profileMenu.classList.remove("active");
  }

  updateUserRole() {
    const userRoleEl = this.profileMenu?.querySelector(".user-role");
    if (userRoleEl) {
      const roleText =
        this.userRole.charAt(0).toUpperCase() + this.userRole.slice(1);
      userRoleEl.textContent = roleText;
    }
  }
}

// ===== SEARCH BAR =====
class SearchBar {
  constructor() {
    this.searchInput = document.querySelector(".search-bar input");
    this.init();
  }

  init() {
    if (this.searchInput) {
      this.searchInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          this.handleSearch(e.target.value);
        }
      });
    }
  }

  handleSearch(query) {
    if (query.trim()) {
      // Search functionality - navigate to courses page with search parameter
      window.location.href = `courses.html?search=${encodeURIComponent(query)}`;
    }
  }
}

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize theme manager
  const themeManager = new ThemeManager();

  // Initialize mobile menu
  const mobileMenu = new MobileMenu();

  // Initialize navigation
  const navigation = new Navigation();

  // Initialize profile dropdown
  const profileDropdown = new ProfileDropdown();

  // Initialize search bar
  const searchBar = new SearchBar();

  // Initialize form handlers
  const formHandler = new FormHandler();

  // Attach form handlers
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    formHandler.handleContactForm(contactForm);
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    formHandler.handleLoginForm(loginForm);
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    formHandler.handleRegisterForm(registerForm);
  }
});

// ===== UTILITIES =====
function showToast(message, type = "info") {
  const toast = new Toast();
  toast.show(message, type);
}

function logout() {
  const toast = new Toast();
  toast.info("Logging out...");
  localStorage.removeItem("userRole");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}
