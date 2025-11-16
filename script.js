// --- Seletores principais ---
const iniciarBtn = document.querySelector(".botoes button");
const videoContainer = document.getElementById("videoContainer");
const videoPrincipal = document.getElementById("videoPrincipal");
const playButton = document.getElementById("playButton");
const progressBar = document.getElementById("progressBar");
const muteBtn = document.getElementById("muteBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const closeBtn = document.getElementById("closeBtn");
const videoWrapper = document.querySelector(".video-wrapper");

// --- Abrir vídeo pausado ---
iniciarBtn.addEventListener("click", () => {
  videoContainer.classList.add("active");
  videoPrincipal.pause();
  videoPrincipal.currentTime = 0;
  playButton.style.display = "block";
  videoWrapper.classList.remove("playing");
  document.body.style.overflow = "hidden"; // impede rolagem de fundo
  videoPrincipal.src = "./video/video-principal.mp4";
});

// --- Play central ---
playButton.addEventListener("click", () => {
  videoPrincipal.play();
  playButton.style.display = "none";
  videoWrapper.classList.add("playing");
});

// --- Clique no vídeo = play/pause ---
videoPrincipal.addEventListener("click", () => {
  if (videoPrincipal.paused) {
    videoPrincipal.play();
    playButton.style.display = "none";
    videoWrapper.classList.add("playing");
  } else {
    videoPrincipal.pause();
    playButton.style.display = "block";
    videoWrapper.classList.remove("playing");
  }
});

// --- Botão "Making Of" usa o mesmo player ---
const makingofBtn = document.getElementById("makingofBtn");

if (makingofBtn) {
  makingofBtn.addEventListener("click", (e) => {
    e.preventDefault(); // impede recarregar a página
    videoPrincipal.src = "./video/makingof.mp4"; 
    videoContainer.classList.add("active");
    videoPrincipal.pause();
    videoPrincipal.currentTime = 0;
    playButton.style.display = "block";
  });
}

// --- Player separado: One Less Lonely Girl ---
const ollgBtn = document.getElementById("ollgBtn");
const ollgContainer = document.getElementById("OLLGContainer");
const videoOLLG = document.getElementById("videoOLLG");
const ollgCloseBtn = ollgContainer.querySelector(".close-btn");

ollgBtn.addEventListener("click", (e) => {
  e.preventDefault();
  ollgContainer.classList.add("active");
  videoOLLG.currentTime = 0;
  videoOLLG.pause();
  document.body.style.overflow = "hidden";
});

// fechar botão
ollgCloseBtn.addEventListener("click", () => {
  ollgContainer.classList.remove("active");
  videoOLLG.pause();
  document.body.style.overflow = "auto";
});

// fechar clicando fora do vídeo
ollgContainer.addEventListener("click", (e) => {
  if (e.target === ollgContainer) {
    ollgContainer.classList.remove("active");
    videoOLLG.pause();
    document.body.style.overflow = "auto";
  }
});

// --- Atualizar progresso ---
videoPrincipal.addEventListener("timeupdate", () => {
  const progress = (videoPrincipal.currentTime / videoPrincipal.duration) * 100;
  progressBar.value = progress;
});

// --- Saltar na barra ---
progressBar.addEventListener("input", () => {
  videoPrincipal.currentTime = (progressBar.value / 100) * videoPrincipal.duration;
});

// --- Mute/unmute ---
muteBtn.addEventListener("click", () => {
  videoPrincipal.muted = !videoPrincipal.muted;
  muteBtn.innerHTML = videoPrincipal.muted
    ? '<i class="fa-solid fa-volume-xmark"></i>'
    : '<i class="fa-solid fa-volume-high"></i>';
});

// --- Tela cheia ---
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    videoWrapper.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

// --- Fechar player ---
closeBtn.addEventListener("click", () => {
  fecharVideo();
});

// --- Fechar clicando fora do vídeo ---
videoContainer.addEventListener("click", (e) => {
  if (e.target === videoContainer) fecharVideo();
});

// --- Função para fechar ---
function fecharVideo() {
  videoContainer.classList.remove("active");
  videoPrincipal.pause();
  videoPrincipal.currentTime = 0;
  playButton.style.display = "block";
  videoWrapper.classList.remove("playing");
  document.body.style.overflow = "auto";
}

// --- Mostrar controles ao mover o mouse ---
let hideTimeout;
videoWrapper.addEventListener("mousemove", () => {
  videoWrapper.classList.add("active-controls");
  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(() => {
    videoWrapper.classList.remove("active-controls");
  }, 2500);
});

// --- Animação do cabeçalho no scroll ---
const cabecalho = document.querySelector(".cabecalho");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    cabecalho.classList.add("scroll");
  } else {
    cabecalho.classList.remove("scroll");
  }
});

// Menu responsivo
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("active");
});

// Expandir descrição
const descricaoCurta = document.getElementById("descricaoCurta");
const descricaoCompleta = document.getElementById("descricaoCompleta");

document.getElementById("expandirDescricao").addEventListener("click", () => {
    descricaoCurta.classList.add("expandindo");

    setTimeout(() => {
        descricaoCurta.style.display = "none";

        descricaoCompleta.style.display = "block";
        descricaoCompleta.classList.add("expandido");
    }, 300);
});

// --- PLAYER PERSONALIZADO PARA O OLLG (CÓPIA DO PRINCIPAL) ---
const wrapperOLLG = document.getElementById("wrapperOLLG");
const playBtnOLLG = document.querySelector(".btn-ollg");
const progressOLLG = document.querySelector("#OLLGContainer .progressBar");
const muteOLLG = document.querySelector("#OLLGContainer .muteBtn");
const fullOLLG = document.querySelector("#OLLGContainer .fullscreenBtn");
const closeOLLG = document.querySelector(".close-ollg");

// abrir OLLG com vídeo pausado
ollgBtn.addEventListener("click", (e) => {
  e.preventDefault();
  ollgContainer.classList.add("active");
  videoOLLG.pause();
  videoOLLG.currentTime = 0;
  playBtnOLLG.style.display = "block";
  wrapperOLLG.classList.remove("playing");
  document.body.style.overflow = "hidden";
});

// play
playBtnOLLG.addEventListener("click", () => {
  videoOLLG.play();
  playBtnOLLG.style.display = "none";
  wrapperOLLG.classList.add("playing");
});

// clicar no vídeo = play/pause
videoOLLG.addEventListener("click", () => {
  if (videoOLLG.paused) {
    videoOLLG.play();
    playBtnOLLG.style.display = "none";
    wrapperOLLG.classList.add("playing");
  } else {
    videoOLLG.pause();
    playBtnOLLG.style.display = "block";
    wrapperOLLG.classList.remove("playing");
  }
});

// progresso
videoOLLG.addEventListener("timeupdate", () => {
  progressOLLG.value = (videoOLLG.currentTime / videoOLLG.duration) * 100;
});

progressOLLG.addEventListener("input", () => {
  videoOLLG.currentTime = (progressOLLG.value / 100) * videoOLLG.duration;
});

// mute
muteOLLG.addEventListener("click", () => {
  videoOLLG.muted = !videoOLLG.muted;
  muteOLLG.innerHTML = videoOLLG.muted
    ? '<i class="fa-solid fa-volume-xmark"></i>'
    : '<i class="fa-solid fa-volume-high"></i>';
});

// fullscreen
fullOLLG.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    wrapperOLLG.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

// fechar
closeOLLG.addEventListener("click", fecharOLLG);
ollgContainer.addEventListener("click", (e) => {
  if (e.target === ollgContainer) fecharOLLG();
});

function fecharOLLG() {
  ollgContainer.classList.remove("active");
  videoOLLG.pause();
  videoOLLG.currentTime = 0;
  playBtnOLLG.style.display = "block";
  wrapperOLLG.classList.remove("playing");
  document.body.style.overflow = "auto";
}

// esconder controles
let hideOLLG;
wrapperOLLG.addEventListener("mousemove", () => {
  wrapperOLLG.classList.add("active-controls");
  clearTimeout(hideOLLG);
  hideOLLG = setTimeout(() => {
    wrapperOLLG.classList.remove("active-controls");
  }, 2500);
});