const galerias = {
    cozinha: {
        titulo: "Cozinhas Planejadas",
        fotos: ["img/cozinha/foto1.jpg", "img/cozinha/foto2.jpg", "img/cozinha/foto3.jpg"],
    },
    banheiro: {
        titulo: "Banheiros e Lavabos",
        fotos: ["img/banheiro/foto1.jpg", "img/banheiro/foto2.jpg", "img/banheiro/foto3.jpg"],
    },
    quarto_casal: {
        titulo: "Quarto de Casal",
        fotos: ["img/quarto/foto1.jpg", "img/quarto/foto2.jpg", "img/quarto/foto3.jpg"],
    },
    escritorio: {
        titulo: "Escritórios e Home Office",
        fotos: ["img/escritorio/foto1.jpg", "img/escritorio/foto2.jpg", "img/escritorio/foto3.jpg"],
    },
    closet: {
        titulo: "Closets e Roupeiros",
        fotos: ["img/closet/foto1.jpg", "img/closet/foto2.jpg", "img/closet/foto3.jpg"],
    },
};

const modal = document.getElementById("modalGaleria");
const modalInner = document.getElementById("modalCarouselInner");
const modalTitle = document.getElementById("modalTitle");
const whatsappLinkModal = document.getElementById("whatsappLinkModal");
const mainCarousel = document.getElementById("mainCarousel");
const mainItems = document.querySelectorAll(".main-carousel .carousel-item");

let currentIndex = 0;
let autoScroll; // Variável para controlar o tempo do carrossel

// --- FUNÇÕES DE CONTROLE DO CARROSSEL ---

function startAutoScroll() {
    // Para qualquer scroll anterior antes de começar um novo (evita duplicar velocidade)
    stopAutoScroll(); 
    autoScroll = setInterval(() => {
        currentIndex++;
        if (currentIndex >= mainItems.length) currentIndex = 0;
        centralizarItem(currentIndex);
    }, 3000);
}

function stopAutoScroll() {
    clearInterval(autoScroll);
}

function centralizarItem(index) {
    currentIndex = index;
    mainItems[index].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
    });
    updateActiveClass();
}

function updateActiveClass() {
    mainItems.forEach((item, idx) => {
        if (idx === currentIndex) item.classList.add("active");
        else item.classList.remove("active");
    });
}

// --- LÓGICA DO MODAL ---

document.querySelectorAll(".btn-ver-mais").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        
        // 1. PARA O CARROSSEL DA PÁGINA
        stopAutoScroll(); 

        const catKey = btn.getAttribute("data-category");
        const categoria = galerias[catKey];

        modalTitle.innerText = categoria.titulo;
        modalInner.innerHTML = "";

        categoria.fotos.forEach((foto, idx) => {
            const item = document.createElement("div");
            item.className = "carousel-item";
            // Inserção limpa da imagem (o estilo é controlado pelo CSS agora)
            item.innerHTML = `<img src="${foto}" alt="Foto ${idx + 1}">`;
            modalInner.appendChild(item);
        });

        const msg = encodeURIComponent(`Olá! Gostaria de um orçamento para um projeto de ${categoria.titulo}.`);
        whatsappLinkModal.href = `https://wa.me/5548996778230?text=${msg}`;
        
        modal.style.display = "block";
        modalInner.scrollLeft = 0;
    });
});

// FUNÇÃO PARA FECHAR O MODAL E RETOMAR O CARROSSEL
function fecharModal() {
    modal.style.display = "none";
    // 2. RETOMA O CARROSSEL DA PÁGINA
    startAutoScroll(); 
}

document.querySelector(".close-modal").onclick = fecharModal;

window.onclick = (e) => {
    if (e.target == modal) fecharModal();
};

// --- EVENTOS DO CARROSSEL PRINCIPAL ---

mainItems.forEach((item, index) => {
    item.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-ver-mais")) return;
        centralizarItem(index);
    });
});

// Navegação no Modal
document.querySelector(".modal-nav.next").onclick = () => {
    const itemWidth = modalInner.offsetWidth;
    const maxScroll = modalInner.scrollWidth - itemWidth;
    if (modalInner.scrollLeft >= maxScroll - 10) modalInner.scrollLeft = 0;
    else modalInner.scrollLeft += itemWidth;
};

document.querySelector(".modal-nav.prev").onclick = () => {
    const itemWidth = modalInner.offsetWidth;
    if (modalInner.scrollLeft <= 10) modalInner.scrollLeft = modalInner.scrollWidth;
    else modalInner.scrollLeft -= itemWidth;
};

// Pausa ao passar o mouse, mas só se o modal estiver fechado
mainCarousel.addEventListener("mouseenter", stopAutoScroll);
mainCarousel.addEventListener("mouseleave", () => {
    if (modal.style.display !== "block") {
        startAutoScroll();
    }
});

// Inicialização
startAutoScroll();
updateActiveClass();