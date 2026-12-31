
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
// WHATSAPP BUTTON
const whatsappButton = document.querySelector(".whatsapp-link");

if (whatsappButton) {
  whatsappButton.href =
    "https://wa.me/447553617164?text=Hi%20Smart%20Solutions,%20I%20am%20interested%20in%20your%20services.";

  whatsappButton.target = "_blank";
}
