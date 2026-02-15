// ✅ 1) PON AQUÍ TUS FOTOS (ruta + caption)
// Puedes agregar más objetos al arreglo.
const FOTOS = [
  { src: "fotos/foto1.jpg", caption: "Caption 1: Besito en el 5 Letras" },
  { src: "fotos/foto2.jpg", caption: "Caption 2: Yo viendote" },
  { src: "fotos/foto3.jpg", caption: "Caption 3: Besito en Puebla" },
  { src: "fotos/foto4.jpg", caption: "Caption 4: Una en el lugar donde nos conocimos" },
];

// ✅ 2) Imagen principal (hero) toma la primera del arreglo
const heroImg = document.getElementById("heroImg");

// Galería
const gallery = document.getElementById("gallery");
const counter = document.getElementById("counter");

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");

// Toast
const toast = document.getElementById("toast");

// Música opcional
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");

// Botones
const confettiBtn = document.getElementById("confettiBtn");
const hugBtn = document.getElementById("hugBtn");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// --- Helpers ---
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function openModal(src, caption) {
  modalImg.src = src;
  modalCaption.textContent = caption || "";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  // Limpieza para evitar “flash” en móvil
  setTimeout(() => {
    modalImg.src = "";
    modalCaption.textContent = "";
  }, 120);
}

// --- Render ---
function render() {
  if (FOTOS.length > 0) heroImg.src = FOTOS[0].src;

  counter.textContent = `${FOTOS.length} foto${FOTOS.length === 1 ? "" : "s"}`;

  gallery.innerHTML = "";
  FOTOS.forEach((f, idx) => {
    const item = document.createElement("button");
    item.className = "gItem";
    item.type = "button";
    item.setAttribute("aria-label", `Abrir foto ${idx + 1}`);

    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = f.src;
    img.alt = `Foto ${idx + 1}`;

    const cap = document.createElement("div");
    cap.className = "gCap";
    cap.textContent = f.caption || "";

    item.appendChild(img);
    item.appendChild(cap);

    item.addEventListener("click", () => openModal(f.src, f.caption));
    gallery.appendChild(item);
  });
}

render();

// --- Modal events ---
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// --- Petals (background) ---
const petals = document.getElementById("petals");

function spawnPetal() {
  const p = document.createElement("div");
  p.className = "petal";

  const x = Math.floor(Math.random() * 100);
  const drift = (Math.random() * 60 - 30).toFixed(1) + "vw";
  const duration = (Math.random() * 5 + 6).toFixed(2) + "s";
  const delay = (Math.random() * 1.2).toFixed(2) + "s";
  const size = (Math.random() * 10 + 10).toFixed(0) + "px";
  const opacity = (Math.random() * 0.35 + 0.55).toFixed(2);

  p.style.setProperty("--x", x + "vw");
  p.style.setProperty("--drift", drift);
  p.style.animationDuration = duration;
  p.style.animationDelay = delay;
  p.style.width = size;
  p.style.height = size;
  p.style.opacity = opacity;

  petals.appendChild(p);
  // remove when done
  setTimeout(() => p.remove(), (parseFloat(duration) + parseFloat(delay) + 0.3) * 1000);
}

// Suave para móvil: pocas partículas constantes
let petalInterval = setInterval(spawnPetal, 480);
for (let i = 0; i < 10; i++) spawnPetal();

// --- “Lluvia de flores” (extra) ---
confettiBtn.addEventListener("click", () => {
  showToast("🌷 Flores para ti");
  for (let i = 0; i < 24; i++) setTimeout(spawnPetal, i * 45);
});

// --- Abrazo virtual ---
hugBtn.addEventListener("click", () => {
  showToast("🫶 Te mando un abrazo (de los que se sienten bonito).");
  // micro animación: un pequeño burst
  for (let i = 0; i < 14; i++) setTimeout(spawnPetal, i * 35);
});

// --- Música (opcional) ---
let musicOn = false;

musicBtn.addEventListener("click", async () => {
  // Si no cargaste música, no falla: solo avisa
  const hasSource = bgMusic.querySelector("source")?.getAttribute("src");
  if (!hasSource) {
    showToast("Agrega tu canción en index.html (opcional).");
    return;
  }

  try {
    if (!musicOn) {
      await bgMusic.play();
      musicOn = true;
      musicLabel.textContent = "Música: ON";
      showToast("🎶 Música activada");
    } else {
      bgMusic.pause();
      musicOn = false;
      musicLabel.textContent = "Música (opcional)";
      showToast("🔇 Música pausada");
    }
  } catch (err) {
    showToast("Tu navegador bloqueó el audio. Toca otra vez.");
  }
});
