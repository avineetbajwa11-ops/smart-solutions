
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// WhatsApp quotation button
const whatsappButton = document.querySelector(".whatsapp-link");

// Replace with your business WhatsApp number
const whatsappNumber = "447XXXXXXXXX";

const message = encodeURIComponent(
  "Hello Smart Solutions! I am interested in your services. I would like to get a quotation."
);

whatsappButton.href = `https://wa.me/${whatsappNumber}?text=${message}`;
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
