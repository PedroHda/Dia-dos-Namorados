"use strict";

// O catálogo é local para o álbum também funcionar abrindo o index.html direto.
const photoList = typeof albumPhotos !== "undefined" ? albumPhotos : [];

const loveNotes = [
  {
    title: "Teu sorriso.",
    message: "Eu gosto do jeito que o teu sorriso muda o meu dia. Às vezes, eu só preciso lembrar dele para sorrir também.",
    signature: "meu motivo de sorrir à toa.",
  },
  {
    title: "Teu abraço.",
    message: "Tem um lugar onde tudo parece ficar mais leve: dentro do teu abraço. É ali que eu encontro uma paz que não sei explicar, só sentir.",
    signature: "meu cantinho de paz é você.",
  },
  {
    title: "Tua voz.",
    message: "A tua ligação é uma das partes que eu mais espero do dia. Ouvir você transforma até um dia comum em um dia que valeu a pena.",
    signature: "só mais cinco minutinhos, amor.",
  },
  {
    title: "Teu carinho.",
    message: "Eu amo o carinho que a gente encontra nas pequenas coisas. Porque amar você também é isso: perceber beleza no que poderia passar despercebido.",
    signature: "nos detalhes, também é amor.",
  },
  {
    title: "Nossas conversas.",
    message: "Das primeiras mensagens até hoje, eu gosto de ter você para conversar. De dividir o que aconteceu, o que eu sinto e até as coisas mais bobinhas.",
    signature: "você é quem eu quero contar.",
  },
  {
    title: "A nossa paz.",
    message: "Com você, eu não preciso de um lugar perfeito nem de um plano extraordinário. Estar pertinho, sendo a gente, já é uma felicidade enorme.",
    signature: "o simples fica lindo com você.",
  },
  {
    title: "Você, por inteiro.",
    message: "Não é só um sorriso, um abraço ou uma conversa. É você. Do teu jeitinho, com todos os teus detalhes. É por isso que eu escolheria a gente de novo.",
    signature: "hoje, amanhã e nos próximos capítulos.",
  },
];

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const noteButtons = [...document.querySelectorAll("[data-note]")];
const noteTitle = document.querySelector("#noteTitle");
const noteMessage = document.querySelector("#noteMessage");
const noteLabel = document.querySelector("#noteLabel");
const noteSignature = document.querySelector("#noteSignature");
const letterDialog = document.querySelector("#letterDialog");
const openLetterButton = document.querySelector("#openLetter");
const closeLetterButton = document.querySelector("#closeLetter");
const celebration = document.querySelector("#celebration");
let selectedNote = 0;
let letterWasOpened = false;

function showNote(index) {
  if (index === selectedNote || !loveNotes[index]) return;
  selectedNote = index;
  const note = loveNotes[index];
  noteLabel.textContent = `BILHETE ${index + 1} DE ${loveNotes.length}`;
  noteTitle.textContent = note.title;
  noteMessage.textContent = note.message;
  noteSignature.textContent = note.signature;
  noteButtons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === index;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  if (!motionPreference.matches && typeof noteMessage.animate === "function") {
    noteMessage.animate(
      [{ opacity: 0.25, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 260, easing: "ease-out" },
    );
  }
}

noteButtons.forEach((button) => {
  button.addEventListener("click", () => showNote(Number(button.dataset.note)));
});

function celebrateLetter() {
  if (motionPreference.matches || letterWasOpened) return;
  letterWasOpened = true;
  for (let index = 0; index < 15; index += 1) {
    const heart = document.createElement("span");
    heart.className = "celebration-heart";
    heart.style.setProperty("--left", `${5 + Math.random() * 90}%`);
    heart.style.setProperty("--size", `${12 + Math.random() * 16}px`);
    heart.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    heart.style.setProperty("--spin", `${Math.random() * 80 - 40}deg`);
    heart.style.setProperty("--duration", `${3 + Math.random() * 2}s`);
    heart.style.setProperty("--delay", `${Math.random() * 0.7}s`);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#icon-heart");
    svg.appendChild(use);
    heart.appendChild(svg);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
    celebration.appendChild(heart);
  }
}

openLetterButton.addEventListener("click", () => {
  if (letterDialog.open) return;
  letterDialog.showModal();
  document.body.classList.add("dialog-open");
  letterDialog.scrollTop = 0;
});
closeLetterButton.addEventListener("click", () => letterDialog.close());

// Um arrasto que começa dentro de uma foto ou da carta não fecha a janela.
function enableBackdropClose(dialog) {
  let startedOnBackdrop = false;
  function isOutside(event) {
    const rect = dialog.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  }
  dialog.addEventListener("pointerdown", (event) => {
    startedOnBackdrop = event.target === dialog && isOutside(event);
  });
  dialog.addEventListener("click", (event) => {
    if (startedOnBackdrop && event.target === dialog && isOutside(event)) dialog.close();
    startedOnBackdrop = false;
  });
}

function syncDialogLock() {
  document.body.classList.toggle("dialog-open", Boolean(document.querySelector("dialog[open]")));
}

enableBackdropClose(letterDialog);
letterDialog.addEventListener("close", () => {
  syncDialogLock();
  openLetterButton.focus({ preventScroll: true });
  celebrateLetter();
});

const memoriesGrid = document.querySelector("#memoriesGrid");
const morePhotosButton = document.querySelector("#showMorePhotos");
const galleryStatus = document.querySelector("#galleryStatus");
const photoDialog = document.querySelector("#photoDialog");
const photoViewport = document.querySelector("#photoViewport");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxTitle = document.querySelector("#lightboxTitle");
const lightboxMessage = document.querySelector("#lightboxMessage");
const photoLoading = document.querySelector("#photoLoading");
const photoError = document.querySelector("#photoError");
const photoCounter = document.querySelector("#photoCounter");
let renderedPhotos = memoriesGrid.children.length;
let currentPhoto = 0;
let photoTrigger = null;

function createMemory(photo, index) {
  const figure = document.createElement("figure");
  figure.className = "memory";
  if (index % 3 === 1) {
    const tape = document.createElement("span");
    tape.className = "memory-tape";
    tape.setAttribute("aria-hidden", "true");
    figure.appendChild(tape);
  }

  const link = document.createElement("a");
  link.className = "memory-open";
  link.href = photo.src;
  link.dataset.openPhoto = index;
  link.setAttribute("aria-label", `Ver foto: ${photo.alt}`);
  link.setAttribute("aria-haspopup", "dialog");
  const imageSpace = document.createElement("span");
  imageSpace.className = "photo-space memory-image";
  const image = document.createElement("img");
  image.src = photo.thumb;
  image.alt = photo.alt;
  image.width = photo.thumbWidth;
  image.height = photo.thumbHeight;
  image.loading = "lazy";
  image.decoding = "async";
  const zoomHint = document.createElement("span");
  zoomHint.className = "photo-zoom";
  zoomHint.textContent = "ver de pertinho";
  imageSpace.append(image, zoomHint);
  link.appendChild(imageSpace);

  const caption = document.createElement("figcaption");
  const title = document.createElement("h3");
  title.textContent = photo.title;
  const message = document.createElement("p");
  message.textContent = photo.message;
  caption.append(title, message);
  figure.append(link, caption);
  return figure;
}

function updateGalleryStatus() {
  galleryStatus.textContent = `${renderedPhotos} de ${photoList.length} lembranças nossas`;
  morePhotosButton.hidden = renderedPhotos >= photoList.length;
}

morePhotosButton.addEventListener("click", () => {
  const firstNewIndex = renderedPhotos;
  const nextCount = Math.min(renderedPhotos + 6, photoList.length);
  const fragment = document.createDocumentFragment();
  for (let index = renderedPhotos; index < nextCount; index += 1) {
    fragment.appendChild(createMemory(photoList[index], index));
  }
  memoriesGrid.appendChild(fragment);
  renderedPhotos = nextCount;
  updateGalleryStatus();
  const firstNewPhoto = memoriesGrid.children[firstNewIndex]?.querySelector("a");
  if (firstNewPhoto) {
    firstNewPhoto.focus({ preventScroll: true });
    firstNewPhoto.scrollIntoView({ behavior: motionPreference.matches ? "instant" : "smooth", block: "center" });
  }
});

function showPhoto(index) {
  if (!photoList.length) return;
  currentPhoto = (index + photoList.length) % photoList.length;
  const photo = photoList[currentPhoto];
  lightboxImage.classList.add("is-loading");
  lightboxImage.hidden = false;
  photoLoading.hidden = false;
  photoError.hidden = true;
  lightboxImage.alt = photo.alt;
  lightboxImage.width = photo.width;
  lightboxImage.height = photo.height;
  lightboxImage.src = photo.src;
  lightboxTitle.textContent = photo.title;
  lightboxMessage.textContent = photo.message;
  photoCounter.textContent = `${currentPhoto + 1} de ${photoList.length}`;

  // Prepara só a próxima foto; as demais carregam conforme a visita ao álbum.
  const nextImage = new Image();
  nextImage.src = photoList[(currentPhoto + 1) % photoList.length].src;
}

lightboxImage.addEventListener("load", () => {
  lightboxImage.classList.remove("is-loading");
  photoLoading.hidden = true;
});
lightboxImage.addEventListener("error", () => {
  lightboxImage.hidden = true;
  photoLoading.hidden = true;
  photoError.hidden = false;
});

memoriesGrid.addEventListener("click", (event) => {
  const link = event.target.closest("[data-open-photo]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const index = Number(link.dataset.openPhoto);
  if (!photoList[index]) return;
  event.preventDefault();
  photoTrigger = link;
  showPhoto(index);
  photoDialog.showModal();
  syncDialogLock();
});

document.querySelector("#closePhoto").addEventListener("click", () => photoDialog.close());
document.querySelector("#previousPhoto").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.querySelector("#nextPhoto").addEventListener("click", () => showPhoto(currentPhoto + 1));
photoDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(currentPhoto + 1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPhoto(currentPhoto - 1);
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    showPhoto(event.key === "Home" ? 0 : photoList.length - 1);
  }
});

let touchStart = null;
photoViewport.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && event.isPrimary) touchStart = { x: event.clientX, y: event.clientY };
});
photoViewport.addEventListener("pointerup", (event) => {
  if (!touchStart) return;
  const distanceX = event.clientX - touchStart.x;
  const distanceY = event.clientY - touchStart.y;
  if (Math.abs(distanceX) > 45 && Math.abs(distanceX) > Math.abs(distanceY) * 1.5) {
    showPhoto(currentPhoto + (distanceX < 0 ? 1 : -1));
  }
  touchStart = null;
});
photoViewport.addEventListener("pointercancel", () => { touchStart = null; });
enableBackdropClose(photoDialog);
photoDialog.addEventListener("close", () => {
  syncDialogLock();
  photoTrigger?.focus({ preventScroll: true });
});

if (photoList.length) {
  const firstPhotos = photoList.slice(0, 3).map(createMemory);
  memoriesGrid.replaceChildren(...firstPhotos);
  renderedPhotos = firstPhotos.length;
  updateGalleryStatus();
}
