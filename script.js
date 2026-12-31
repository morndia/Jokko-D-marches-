const WHATSAPP_NUMBER = "221762478287";
const EMAIL_ADDRESS = "jokkodemarches@gmail.com";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const form = document.getElementById("request-form");
const status = document.getElementById("form-status");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".choose-offer").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("offre").value = button.dataset.offer;
    document.getElementById("demande").scrollIntoView({ behavior: "smooth" });
  });
});

function messageText() {
  if (!form.reportValidity()) return null;

  const prices = { Essentielle: "3 000", Standard: "7 500", Premium: "15 000" };
  const offer = form.offre.value;

  if (!prices[offer]) return null;

  return [
    "Bonjour Jokko Démarches,",
    `Nom : ${form.nom.value.trim()}`,
    `Téléphone : ${form.tel.value.trim()}`,
    `Offre : ${offer} (${prices[offer]} FCFA)`,
    `Besoin : ${form.besoin.value.trim()}`,
    "Merci de confirmer les modalités avant paiement."
  ].join("\n");
}

form.addEventListener("submit", (event) => {

  event.preventDefault();
  const message = messageText();
  if (!message) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  status.textContent = "Message préparé dans WhatsApp.";
});

document.getElementById("mail-button").addEventListener("click", () => {
  const message = messageText();
  if (!message) return;
  window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Demande Jokko Démarches")}&body=${encodeURIComponent(message)}`;
});

document.getElementById("copy-button").addEventListener("click", async () => {
  const message = messageText();
  if (!message) return;

  try {
    await navigator.clipboard.writeText(message);
    status.textContent = "Message copié.";
  } catch {
    status.textContent = "La copie automatique n'est pas disponible dans ce navigateur.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
