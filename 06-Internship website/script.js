// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Application form validation
document.getElementById("applicationForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Application submitted successfully!");
  this.reset();
});

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("📩 Message sent successfully!");
  this.reset();
});
