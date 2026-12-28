// À COMPLÉTER
const WHATSAPP = ""; // ex. "221XXXXXXXXX" (sans + ni espaces)
const EMAIL = "";    // votre adresse e-mail

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", nav.classList.toggle("open"));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
});

const form = document.getElementById("form");
const status = document.getElementById("status");
const message = () =>
  `Bonjour Jokko Démarches,\nNom : ${form.nom.value}\nTéléphone : ${form.tel.value}\nBesoin : ${form.besoin.value}`;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!WHATSAPP) { status.textContent = "Numéro WhatsApp pas encore configuré."; return; }
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`;
});
document.getElementById("mail").addEventListener("click", () => {
  if (!form.reportValidity()) return;
  if (!EMAIL) { status.textContent = "Adresse e-mail pas encore configurée."; return; }
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Demande")}&body=${encodeURIComponent(message())}`;
});
document.getElementById("copy").addEventListener("click", async () => {
  if (!form.reportValidity()) return;
  try { await navigator.clipboard.writeText(message()); status.textContent = "Message copié."; }
  catch { status.textContent = "La copie a échoué."; }
});
