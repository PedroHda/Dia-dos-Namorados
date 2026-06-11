const messages = [
  "Desde a primeira vez que te vi na igreja, já fiquei completamente apaixonado.",
  "Meu Amor, você é o motivo de eu ir dormir feliz e acordar com um sorriso no rosto.",
  "Seu sorriso é o me da motivos para ser feliz.",
  "Não tenho um lugar favorito, mas sim uma pessoa favorita. Qualquer lugar contigo vira meu lugar favorito.",
  "Eu te Amo ❤️"
];

const photoCaptions = [
  "Meu lugar favorito é qualquer lugar com você, Helena.",
  "Seu sorriso é o meu motivo de ser feliz.",
  "Desde a igreja, meu coração já sabia.",
  "A nossa história começou simples e ficou linda rápido.",
  "Eu escolheria esse carinho em todos os dias.",
  "Eu te Amo ❤️"
];

const photoCarousel = document.querySelector("#photoCarousel");
const photoSlides = [...document.querySelectorAll(".photo-slide")];
const photoDots = document.querySelector("#photoDots");
const photoCaption = document.querySelector("#photoCaption");
const prevPhoto = document.querySelector("#prevPhoto");
const nextPhotoButton = document.querySelector("#nextPhoto");
const messageText = document.querySelector("#messageText");
const messageDots = document.querySelector("#messageDots");
const heartsLayer = document.querySelector("#heartsLayer");
const dateStatus = document.querySelector("#dateStatus");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let messageIndex = 0;
let photoIndex = 0;
let photoTimer;

function updateDateStatus() {
  if (!dateStatus) return;

  const now = new Date();
  const target = new Date(now.getFullYear(), 5, 12);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const days = Math.round((targetDay - today) / 86400000);

  if (days > 1) {
    dateStatus.textContent = `Faltam ${days} dias`;
  } else if (days === 1) {
    dateStatus.textContent = "Falta 1 dia";
  } else if (days === 0) {
    dateStatus.textContent = "Hoje é o nosso dia";
  } else {
    dateStatus.textContent = "Todo dia é dia";
  }
}

function updatePhotoDots() {
  [...photoDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-active", index === photoIndex);
  });
}

function setPhotoSlide(nextIndex) {
  if (!photoSlides.length) return;

  photoIndex = (nextIndex + photoSlides.length) % photoSlides.length;

  photoSlides.forEach((slide, index) => {
    slide.classList.toggle("is-active", index === photoIndex);
  });

  photoCaption.textContent = photoCaptions[photoIndex] ?? "Meu lugar favorito é do seu lado.";
  updatePhotoDots();
}

function resetPhotoLoop() {
  window.clearInterval(photoTimer);

  if (reduceMotion || photoSlides.length < 2) return;

  photoTimer = window.setInterval(() => {
    setPhotoSlide(photoIndex + 1);
  }, 4200);
}

function movePhoto(direction) {
  setPhotoSlide(photoIndex + direction);
  resetPhotoLoop();
}

function buildPhotoDots() {
  if (!photoDots) return;

  photoSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "photo-dot";
    dot.setAttribute("aria-label", `Foto ${index + 1}`);
    dot.addEventListener("click", () => {
      setPhotoSlide(index);
      resetPhotoLoop();
    });
    photoDots.appendChild(dot);
  });

  updatePhotoDots();
}

function startPhotoCarousel() {
  if (!photoSlides.length) return;

  buildPhotoDots();
  setPhotoSlide(0);

  prevPhoto.addEventListener("click", () => movePhoto(-1));
  nextPhotoButton.addEventListener("click", () => movePhoto(1));

  photoCarousel.addEventListener("mouseenter", () => window.clearInterval(photoTimer));
  photoCarousel.addEventListener("mouseleave", resetPhotoLoop);
  photoCarousel.addEventListener("focusin", () => window.clearInterval(photoTimer));
  photoCarousel.addEventListener("focusout", resetPhotoLoop);

  resetPhotoLoop();
}

function buildMessageDots() {
  messages.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "message-dot";
    dot.setAttribute("aria-label", `Mensagem ${index + 1}`);
    dot.addEventListener("click", () => showMessage(index));
    messageDots.appendChild(dot);
  });
}

function updateMessageDots() {
  [...messageDots.children].forEach((dot, index) => {
    dot.classList.toggle("is-active", index === messageIndex);
  });
}

function showMessage(nextIndex) {
  if (nextIndex === messageIndex) return;

  messageText.classList.add("is-fading");

  window.setTimeout(() => {
    messageIndex = nextIndex;
    messageText.textContent = messages[messageIndex];
    updateMessageDots();
    messageText.classList.remove("is-fading");
  }, 420);
}

function startMessageLoop() {
  buildMessageDots();
  updateMessageDots();

  if (reduceMotion) return;

  window.setInterval(() => {
    showMessage((messageIndex + 1) % messages.length);
  }, 4600);
}

function spawnHeart() {
  if (!heartsLayer) return;

  const heart = document.createElement("span");
  const size = 10 + Math.random() * 28;
  const drift = (Math.random() * 160 - 80).toFixed(0);
  const spin = 35 + Math.random() * 90;
  const colors = [
    "rgba(255, 247, 238, 0.88)",
    "rgba(242, 196, 109, 0.7)",
    "rgba(217, 50, 111, 0.78)",
    "rgba(164, 17, 63, 0.62)"
  ];

  heart.className = "heart";
  heart.style.setProperty("--left", `${Math.random() * 100}%`);
  heart.style.setProperty("--size", `${size}px`);
  heart.style.setProperty("--drift", `${drift}px`);
  heart.style.setProperty("--spin", `${spin}deg`);
  heart.style.setProperty("--duration", `${8 + Math.random() * 7}s`);
  heart.style.setProperty("--heart-opacity", `${0.18 + Math.random() * 0.34}`);
  heart.style.setProperty("--heart-color", colors[Math.floor(Math.random() * colors.length)]);

  heart.addEventListener("animationend", () => heart.remove());
  heartsLayer.appendChild(heart);
}

function startHearts() {
  if (reduceMotion) return;

  for (let index = 0; index < 18; index += 1) {
    window.setTimeout(spawnHeart, index * 180);
  }

  window.setInterval(spawnHeart, 620);
}

function revealNotes() {
  const notes = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    notes.forEach((note) => note.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.24 }
  );

  notes.forEach((note) => observer.observe(note));
}

updateDateStatus();
startPhotoCarousel();
startMessageLoop();
startHearts();
revealNotes();
