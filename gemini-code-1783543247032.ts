// Mapeamento explícito dos elementos HTML
const openBtn = document.getElementById('openBtn') as HTMLButtonElement | null;
const initialScreen = document.getElementById('initialScreen') as HTMLDivElement | null;
const contentScreen = document.getElementById('contentScreen') as HTMLDivElement | null;
const bgMusic = document.getElementById('bg-music') as HTMLAudioElement | null;

if (openBtn && initialScreen && contentScreen) {
    openBtn.addEventListener('click', () => {
        // Altera a tela visível escondendo o início e revelando a carta
        initialScreen.classList.add('hidden');
        contentScreen.classList.remove('hidden');

        // Toca a música após o clique obrigatório do usuário
        if (bgMusic) {
            bgMusic.play().catch((error) => {
                console.log("A reprodução automática de áudio foi contida pelo navegador:", error);
            });
        }

        // Dá o gatilho para o carrossel de fotos iniciar
        startCarousel();
    });
}

function startCarousel(): void {
    const images = document.querySelectorAll('.carousel-img') as NodeListOf<HTMLImageElement>;
    if (images.length === 0) return;

    let currentIndex = 0;

    // Altera a imagem ativa a cada 3 segundos criando a transição de fade do CSS
    setInterval(() => {
        images[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('active');
    }, 3000);
}