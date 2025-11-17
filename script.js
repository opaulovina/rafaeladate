// --- Seletores principais ---
const iniciarBtn = document.querySelector(".botoes button");
const videoContainer = document.getElementById("videoContainer");
const closeBtn = document.getElementById("closeBtn"); // Seletor do botão X no topo do VÍDEO PRINCIPAL

// --- Abrir vídeo principal (Dailymotion) ---
iniciarBtn.addEventListener("click", () => {
    videoContainer.classList.add("active");
    document.body.style.overflow = "hidden"; // impede rolagem de fundo
});

// --- Fechar player principal ---
closeBtn.addEventListener("click", () => {
    fecharVideoPrincipal();
});

// --- Fechar clicando fora do vídeo ---
videoContainer.addEventListener("click", (e) => {
    if (e.target === videoContainer) fecharVideoPrincipal();
});

// --- Função para fechar o container do Dailymotion (VÍDEO PRINCIPAL) ---
function fecharVideoPrincipal() {
    videoContainer.classList.remove("active");
    // O vídeo do Dailymotion continua a rodar, o usuário deve pausar.
    document.body.style.overflow = "auto";
}

// -----------------------------------------------------------------------------------
// --- VÍDEO MAKING OF ---
// -----------------------------------------------------------------------------------
const makingofBtn = document.getElementById("makingofBtn");
const makingOfContainer = document.getElementById("makingOfContainer");
const closeMakingOf = document.getElementById("closeMakingOf");

if (makingofBtn) {
    // Abrir Making Of
    makingofBtn.addEventListener("click", (e) => {
        e.preventDefault(); // impede recarregar a página
        makingOfContainer.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

// Fechar Making Of (Botão X)
closeMakingOf.addEventListener("click", () => {
    fecharMakingOf();
});

// Fechar Making Of (Clicando fora)
makingOfContainer.addEventListener("click", (e) => {
    if (e.target === makingOfContainer) fecharMakingOf();
});

function fecharMakingOf() {
    makingOfContainer.classList.remove("active");
    document.body.style.overflow = "auto";
}

// -----------------------------------------------------------------------------------
// --- VÍDEO OLLG (One Less Lonely Girl) ---
// -----------------------------------------------------------------------------------
const ollgBtn = document.getElementById("ollgBtn");
const ollgContainer = document.getElementById("OLLGContainer");
const closeOLLG = document.getElementById("closeOLLG"); // Seletor do botão X no topo do OLLG

// Abrir OLLG
ollgBtn.addEventListener("click", (e) => {
    e.preventDefault();
    ollgContainer.classList.add("active");
    document.body.style.overflow = "hidden";
});

// Fechar OLLG (Botão X)
closeOLLG.addEventListener("click", () => {
    fecharOLLG();
});

// Fechar OLLG (Clicando fora)
ollgContainer.addEventListener("click", (e) => {
    if (e.target === ollgContainer) fecharOLLG();
});

function fecharOLLG() {
    ollgContainer.classList.remove("active");
    document.body.style.overflow = "auto";
}

// -----------------------------------------------------------------------------------
// --- Código de UI (Não relacionado a vídeo) ---
// -----------------------------------------------------------------------------------

// Animação do cabeçalho no scroll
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