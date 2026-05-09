// Wait for the page to load before binding UI behavior.
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hide");
  }, 700);
});

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const themeToggle = document.getElementById("themeToggle");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const revealElements = document.querySelectorAll(".reveal");
  const navLinks = document.querySelectorAll(".nav-menu a");

  // Sticky header visual change + scroll-to-top visibility.
  function handleScroll() {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    if (window.scrollY > 400) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // Mobile nav toggle.
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // Close mobile nav when clicking a menu item.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("show"));
  });

  // Dark / light mode toggle with local storage persistence.
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  });

  // Scroll to top button behavior.
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Intersection Observer for smooth reveal animations.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Contact form validation.
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let isValid = true;

    clearError(name);
    clearError(email);
    clearError(message);
    formStatus.textContent = "";

    if (name.value.trim().length < 2) {
      showError(name, "Please enter at least 2 characters for your name.");
      isValid = false;
    }

    if (!isEmailValid(email.value.trim())) {
      showError(email, "Please enter a valid email address.");
      isValid = false;
    }

    if (message.value.trim().length < 10) {
      showError(message, "Message should be at least 10 characters long.");
      isValid = false;
    }

    if (!isValid) {
      formStatus.style.color = "#ef4444";
      formStatus.textContent = "Please fix the errors and try again.";
      return;
    }

    formStatus.style.color = "#22c55e";
    formStatus.textContent = "Message sent successfully! (Demo submission)";
    form.reset();
  });

});

function showError(inputElement, message) {
  const group = inputElement.closest(".input-group");
  const error = group.querySelector(".error-message");
  error.textContent = message;
}

function clearError(inputElement) {
  const group = inputElement.closest(".input-group");
  const error = group.querySelector(".error-message");
  error.textContent = "";
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

