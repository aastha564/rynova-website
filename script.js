// Smooth scroll
function goToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Form
function sendMessage() {
  alert("Message sent successfully!");
  return false;
}