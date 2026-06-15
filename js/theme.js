// ============================================
// DARK/LIGHT THEME TOGGLE FUNCTIONALITY
// ============================================

document.addEventListener("DOMContentLoaded", function () {
  const themeToggles = document.querySelectorAll(".theme-toggle");
  const htmlElement = document.documentElement;

  // Check for saved theme preference or default to 'light'
  const currentTheme = localStorage.getItem("theme") || "light";
  htmlElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  // Add click event listener to theme toggle buttons
  themeToggles.forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });

  // ============================================
  // LANGUAGE SWITCHING FUNCTIONALITY
  // ============================================

  const langBtns = document.querySelectorAll(".lang-btn");
  const currentLang = localStorage.getItem("language") || "en";

  // Set initial language
  setLanguage(currentLang);

  // Add click listeners to language buttons
  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
    });
  });
});

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
  const htmlElement = document.documentElement;
  const currentTheme = htmlElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  // Update the theme
  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update the icon
  updateThemeIcon(newTheme);

  // Add animation to theme toggle buttons
  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.style.transform = "rotate(0deg)";
    setTimeout(() => {
      btn.style.transform = "rotate(360deg)";
    }, 10);
  });
}

/**
 * Update the theme toggle button icon based on current theme
 * @param {string} theme - Current theme ('light' or 'dark')
 */
function updateThemeIcon(theme) {
  const themeToggles = document.querySelectorAll(".theme-toggle");

  themeToggles.forEach((toggle) => {
    const themeIcon = toggle.querySelector(".theme-icon");
    if (!themeIcon) return;

    if (theme === "dark") {
      themeIcon.innerHTML =
        "<img src='./assets/image/moon.png' alt='Moon' width='20' height='20'>"; // Sun icon for light mode option
      toggle.setAttribute("title", "Switch to Light Mode");
    } else {
      themeIcon.innerHTML =
        "<img src='./assets/image/sun.png' alt='Sun' width='20' height='20'>"; // Moon icon for dark mode option
      toggle.setAttribute("title", "Switch to Dark Mode");
    }
  });
}

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

// ============================================
// NAVBAR HIDE ON SCROLL
// ============================================

let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll <= 0) {
    navbar.style.boxShadow = "var(--shadow-md)";
  } else if (currentScroll > lastScrollTop) {
    // Scrolling Down
    navbar.style.boxShadow = "var(--shadow-lg)";
  } else {
    // Scrolling Up
    navbar.style.boxShadow = "var(--shadow-md)";
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

// Create scroll to top button
// const scrollTopBtn = document.createElement("button");
// scrollTopBtn.className = "btn btn-primary";
// scrollTopBtn.style.cssText = `
//     position: fixed;
//     bottom: 2rem;
//     right: 2rem;
//     width: 50px;
//     height: 50px;
//     border-radius: 50%;
//     display: none;
//     justify-content: center;
//     align-items: center;
//     font-size: 1.5rem;
//     z-index: 1000;
//     opacity: 0;
//     transition: opacity 0.3s ease;
// `;
// scrollTopBtn.innerHTML = "↑";
// scrollTopBtn.setAttribute("title", "Scroll to Top");
// document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.style.display = "flex";
    setTimeout(() => {
      scrollTopBtn.style.opacity = "1";
    }, 10);
  } else {
    scrollTopBtn.style.opacity = "0";
    setTimeout(() => {
      scrollTopBtn.style.display = "none";
    }, 300);
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.animation = "slideInLeft 0.6s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe skill items for animation
document
  .querySelectorAll(".skill-item, .timeline-item, .project-card")
  .forEach((element) => {
    element.style.opacity = "0";
    observer.observe(element);
  });

// ============================================
// CONTACT FORM HANDLING
// ============================================

const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const form = contactForm.querySelector("form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const name = form.children[0].querySelector("input").value;
      const email = form.children[1].querySelector("input").value;
      const message = form.children[2].querySelector("textarea").value;

      // Simple validation
      if (!name || !email || !message) {
        alert("Please fill in all fields");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return;
      }

      // Show success message
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = "Message Sent! ✓";
      btn.disabled = true;

      // Reset form
      form.reset();

      // Restore button after 3 seconds
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    });
  }
}

// ============================================
// NAVBAR TOGGLE CLOSE ON LINK CLICK
// ============================================

const navbarToggle = document.querySelector(".navbar-toggler");
const navbarNav = document.querySelector("#navbarNav");

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (navbarNav.classList.contains("show")) {
      navbarToggle.click();
    }
  });
});

// ============================================
// PROGRESS BAR ANIMATION
// ============================================

const skillsSection = document.getElementById("skills");
if (skillsSection) {
  const observer2 = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.querySelectorAll(".progress-bar").forEach((bar) => {
            const width = bar.style.width;
            bar.style.width = "0";
            setTimeout(() => {
              bar.style.transition = "width 1.5s ease";
              bar.style.width = width;
            }, 100);
          });
          observer2.unobserve(skillsSection);
        }
      });
    },
    { threshold: 0.5 },
  );

  observer2.observe(skillsSection);
}

// ============================================
// ACTIVE NAV LINK HIGHLIGHTING
// ============================================

window.addEventListener("scroll", () => {
  let current = "";

  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === `#${current}`) {
      link.classList.add("active");
      link.style.color = "var(--primary-color)";
    } else {
      link.style.color = "var(--text-secondary)";
    }
  });
});

// ============================================
// LANGUAGE SWITCHING FUNCTIONALITY
// ============================================

/**
 * Set language and update all translatable text
 * @param {string} lang - Language code ('en' or 'km')
 */
function setLanguage(lang) {
  localStorage.setItem("language", lang);

  // Update active button
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-lang") === lang) {
      btn.classList.add("active");
    }
  });

  // Update all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  // Update all elements with data-i18n-placeholder attribute
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      element.placeholder = translations[lang][key];
    }
  });

  // Update all elements with data-i18n-title attribute
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    const key = element.getAttribute("data-i18n-title");
    if (translations[lang] && translations[lang][key]) {
      element.title = translations[lang][key];
    }
  });

  // Update HTML lang attribute
  document.documentElement.lang = lang;
}

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log(
  "% Welcome to my Portfolio!",
  "font-size: 20px; font-weight: bold; color: #6366f1;",
);
console.log(
  "%cFeel free to explore my work and get in touch!",
  "font-size: 14px; color: #6b7280;",
);
