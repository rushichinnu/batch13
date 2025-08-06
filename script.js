// Modern JavaScript with ES6+ features
class DevOpsWebsite {
  constructor() {
    this.init();
    this.setupEventListeners();
    this.startAnimations();
    this.initCourseAccordion();
  }

  init() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 100,
    });

    // Start countdown timer
    this.startCountdown();

    // Animate counters
    this.animateCounters();

    // Setup smooth scrolling
    this.setupSmoothScrolling();

    // Initialize navbar scroll effect
    this.initNavbarScroll();
  }

  setupEventListeners() {
    // Mobile menu toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");

    mobileToggle?.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      this.toggleMobileMenu(mobileToggle);
    });

    // Close promo banner
    const promoClose = document.querySelector(".promo-close");
    promoClose?.addEventListener("click", () => {
      document.querySelector(".promo-banner").style.display = "none";
    });

    // CTA buttons
    const ctaButtons = document.querySelectorAll(
      ".cta-button, .cta-large-button"
    );
    ctaButtons.forEach((button) => {
      button.addEventListener("click", this.handleCTAClick.bind(this));
    });

    // Navigation links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", this.handleNavClick.bind(this));
    });

    // Resize handler
    window.addEventListener(
      "resize",
      debounce(this.handleResize.bind(this), 250)
    );
  }

  toggleMobileMenu(toggle) {
    const lines = toggle.querySelectorAll(".hamburger-line");
    toggle.classList.toggle("active");

    if (toggle.classList.contains("active")) {
      lines[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      lines[1].style.opacity = "0";
      lines[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
    } else {
      lines.forEach((line) => {
        line.style.transform = "";
        line.style.opacity = "";
      });
    }
  }

  startCountdown() {
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + 24); // 24 hours from now

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        this.handleCountdownEnd();
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      this.updateCountdownDisplay({ days, hours, minutes, seconds });
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  updateCountdownDisplay({ days, hours, minutes, seconds }) {
    const elements = {
      days: document.getElementById("days"),
      hours: document.getElementById("hours"),
      minutes: document.getElementById("minutes"),
      seconds: document.getElementById("seconds"),
    };

    Object.entries({ days, hours, minutes, seconds }).forEach(
      ([key, value]) => {
        const element = elements[key];
        if (element) {
          const formattedValue = value.toString().padStart(2, "0");
          if (element.textContent !== formattedValue) {
            element.textContent = formattedValue;
            this.addNumberFlipAnimation(element);
          }
        }
      }
    );
  }

  addNumberFlipAnimation(element) {
    element.style.transform = "scale(1.1)";
    element.style.color = "#f59e0b";

    setTimeout(() => {
      element.style.transform = "";
      element.style.color = "";
    }, 150);
  }

  handleCountdownEnd() {
    const countdownSection = document.querySelector(".countdown-section");
    if (countdownSection) {
      countdownSection.innerHTML = `
                <div class="countdown-ended">
                    <i class="fas fa-fire"></i>
                    <h4>Offer Extended!</h4>
                    <p>Limited time offer still available</p>
                </div>
            `;
    }
  }

  animateCounters() {
    const counters = document.querySelectorAll("[data-count]");

    const animateCounter = (counter) => {
      const target = parseInt(counter.getAttribute("data-count"));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current).toLocaleString();
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };

      updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });

    counters.forEach((counter) => observer.observe(counter));
  }

  setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
          const offsetTop = target.offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      });
    });
  }

  initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    let lastScrollY = window.scrollY;

    const updateNavbar = () => {
      const scrollY = window.scrollY;

      if (scrollY > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      // Hide/show navbar on scroll
      if (scrollY > lastScrollY && scrollY > 300) {
        navbar.style.transform = "translateY(-100%)";
      } else {
        navbar.style.transform = "translateY(0)";
      }

      lastScrollY = scrollY;
    };

    window.addEventListener("scroll", throttle(updateNavbar, 10));
  }

  handleCTAClick(e) {
    const button = e.currentTarget;

    // Add click animation
    this.addButtonClickAnimation(button);

    // Simulate enrollment process
    this.simulateEnrollment();
  }

  addButtonClickAnimation(button) {
    const ripple = document.createElement("div");
    ripple.className = "button-ripple";
    ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = rect.width / 2 - size / 2 + "px";
    ripple.style.top = rect.height / 2 - size / 2 + "px";

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  }

  simulateEnrollment() {
    // Create success notification
    this.showNotification("🚀 Redirecting to enrollment page...", "success");

    setTimeout(() => {
      // Simulate redirect (replace with actual enrollment URL)
      console.log("Redirecting to enrollment...");
    }, 1500);
  }

  handleNavClick(e) {
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => link.classList.remove("active"));
    e.currentTarget.classList.add("active");
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #333;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => (notification.style.transform = "translateX(0)"), 100);
    setTimeout(() => {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  handleResize() {
    // Recalculate animations and layouts on resize
    AOS.refresh();
  }

  startAnimations() {
    // Add entrance animations to key elements
    const animateOnLoad = () => {
      document.body.classList.add("loaded");
    };

    window.addEventListener("load", animateOnLoad);

    // Add scroll-triggered animations
    this.setupScrollAnimations();
  }

  setupScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".curriculum-card, .tech-item").forEach((el) => {
      observer.observe(el);
    });
  }
  // Accordion functionality for course content
  initCourseAccordion() {
    const accordionItems = document.querySelectorAll(".accordion-item");

    accordionItems.forEach((item, index) => {
      const header = item.querySelector(".accordion-header");

      header.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all other accordion items
        accordionItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove("active");
        } else {
          item.classList.add("active");
        }
      });

      // Optional: Open first item by default
      if (index === 0) {
        item.classList.add("active");
      }
    });
  }
}

// Utility functions
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Add CSS for button ripple effect
const style = document.createElement("style");
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .button-ripple {
        z-index: 1;
    }
    
    .loaded .hero-content > * {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Initialize the website when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new DevOpsWebsite();
});

// Add AOS CSS
const aosLink = document.createElement("link");
aosLink.href = "https://unpkg.com/aos@2.3.1/dist/aos.css";
aosLink.rel = "stylesheet";
document.head.appendChild(aosLink);

// Add to existing script.js

// FAQ Functionality
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all other FAQ items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove("active");
      } else {
        item.classList.add("active");
      }
    });
  });
});

// Enhanced Timeline Animation
const observeTimeline = () => {
  const timelineItems = document.querySelectorAll(".timeline-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform =
      index % 2 === 0 ? "translateX(-50px)" : "translateX(50px)";
    item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(item);
  });
};

// Certificate Animation
const animateCertificate = () => {
  const certificate = document.querySelector(".certificate-frame");

  if (certificate) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            certificate.style.transform = "rotateY(0deg) scale(1.02)";
            setTimeout(() => {
              certificate.style.transform = "rotateY(-5deg) scale(1)";
            }, 1000);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(certificate);
  }
};

// Initialize new animations
observeTimeline();
animateCertificate();

// Company logos hover effect
const companyLogos = document.querySelectorAll(".company-logo");
companyLogos.forEach((logo) => {
  logo.addEventListener("mouseenter", function () {
    this.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    this.style.color = "white";
    this.style.transform = "translateY(-3px) scale(1.05)";
  });

  logo.addEventListener("mouseleave", function () {
    this.style.background = "";
    this.style.color = "";
    this.style.transform = "";
  });
});

// Project cards interaction
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    const icon = this.querySelector(".project-icon");
    icon.style.transform = "scale(1.1) rotate(5deg)";
  });

  card.addEventListener("mouseleave", function () {
    const icon = this.querySelector(".project-icon");
    icon.style.transform = "";
  });
});
