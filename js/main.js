// ====================== MAIN.JS ======================
// Handles responsive nav, scrolling, slider, interactivity

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileMenuCloseBtn = document.querySelector(".mobile-menu-close");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", !isExpanded);
      mobileMenu.setAttribute("aria-hidden", isExpanded);
      mobileMenu.classList.toggle("active");
      document.body.style.overflow = isExpanded ? "auto" : "hidden";
    });
  }

  if (mobileMenuCloseBtn && mobileMenuBtn && mobileMenu) {
    mobileMenuCloseBtn.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileMenu.classList.remove("active");
    });
  }

  // Smooth Scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 100,
          behavior: "smooth",
        });
      }
    });
  });

  // ===================== Testimonials Slider =====================
  const slides = document.querySelectorAll(".testimonial-slide");
  const dots = document.querySelectorAll(".testimonial-dots .dot");
  const prevButton = document.querySelector(".testimonial-prev");
  const nextButton = document.querySelector(".testimonial-next");
  let currentIndex = 0;

  const updateSlider = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  };

  if (slides.length && prevButton && nextButton) {
    prevButton.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlider(currentIndex);
    });

    nextButton.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider(currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        currentIndex = i;
        updateSlider(currentIndex);
      });
    });

    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlider(currentIndex);
    }, 5000);
  }

  // ===================== Service Card Hover Effects =====================
  const serviceCards = document.querySelectorAll(".service-card");
  serviceCards.forEach((card) => {
    const details = card.querySelector(".service-details");
    if (!details) return;

    card.addEventListener("mouseenter", () => {
      details.style.opacity = "1";
      details.style.visibility = "visible";
    });

    card.addEventListener("mouseleave", () => {
      details.style.opacity = "0";
      details.style.visibility = "hidden";
    });

    card.addEventListener("click", () => {
      const isVisible = details.style.opacity === "1";
      details.style.opacity = isVisible ? "0" : "1";
      details.style.visibility = isVisible ? "hidden" : "visible";
    });
  });

  // ===================== Sticky Header =====================
  const header = document.querySelector(".header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 100);
    });
  }

  // ===================== Contact Form Submission =====================
  const form = document.querySelector("form");
  if (form && form.action.includes("formsubmit.co")) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
      })
        .then((response) => {
          if (response.ok) {
            alert("Message sent successfully!");
            form.reset();
          } else {
            alert("Error sending message. Please try again.");
          }
        })
        .catch(() => {
          alert("Network error. Please check your connection.");
        });
    });
  }
});
