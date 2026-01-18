// Navbar scroll effect
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

document.addEventListener("DOMContentLoaded", function () {
  const discountModal = new bootstrap.Modal(
    document.getElementById("discountModal")
  );

  setTimeout(function () {
    discountModal.show();
  }, 2000);

  document.getElementById("emailForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert(
      "Thank you for subscribing! Check your email for your 10% discount code."
    );
    discountModal.hide();
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
});
