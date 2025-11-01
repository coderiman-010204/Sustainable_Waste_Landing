// Mobile Nav Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Counter animation
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(animateCounters, 20);
    } else {
      counter.innerText = target;
    }
  });
};

// Trigger animation when in view
const impact = document.querySelector('.impact');
let hasAnimated = false;
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !hasAnimated) {
      animateCounters();
      hasAnimated = true;
    }
  });
}, { threshold: 0.5 });
observer.observe(impact);

// CONTACT FORM SUBMISSION (front-end only)
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Create success message element
      let successMsg = document.createElement("div");
      successMsg.textContent = "✅ Message Sent Successfully!";
      successMsg.classList.add("success-message");

      // Append message if not already present
      if (!contactForm.querySelector(".success-message")) {
        contactForm.appendChild(successMsg);

        // Reset form fields
        contactForm.reset();

        // Fade out and remove message after 3 seconds
        setTimeout(() => {
          successMsg.style.opacity = "0";
          setTimeout(() => successMsg.remove(), 600);
        }, 3000);
      }
    });
  }
});
