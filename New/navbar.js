// --- Elementos del DOM ---
const navbar = document.getElementById('navbar');
const heroBackground = document.getElementById('hero-background');
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const closeMobileMenuButton = document.getElementById('close-mobile-menu');
const menuOverlay = document.getElementById('menu-overlay');

let lastScrollY = window.scrollY;

// --- Función para manejar el scroll ---
const handleScroll = () => {
    const currentScrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    // Cambiar fondo del navbar al hacer scroll
    if (currentScrollY > 10) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        navbar.style.backdropFilter = 'none';
    }

    // Ocultar/mostrar navbar al hacer scroll
    if (currentScrollY > lastScrollY && currentScrollY > navbar.offsetHeight) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;

    // Efecto parallax en la imagen de fondo
    if (currentScrollY <= viewportHeight) {
        const scrollProgress = currentScrollY / viewportHeight;
        heroBackground.style.opacity = Math.max(0, 1 - scrollProgress * 1.5);
        heroBackground.style.transform = `translateY(${currentScrollY * 0.5}px) scale(${1 + scrollProgress * 0.1})`;
    }
};

const openMenu = () => {
    mobileMenu.classList.remove('translate-x-full');
    menuOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
};
const closeMenu = () => {
    mobileMenu.classList.add('translate-x-full');
    menuOverlay.classList.add('hidden');
    document.body.style.overflow = ''; // Restaura el scroll
};

// --- Event Listeners ---
window.addEventListener('scroll', handleScroll);
mobileMenuButton.addEventListener('click', openMenu);
closeMobileMenuButton.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

// Verificar que los elementos existen antes de agregar event listeners
if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', toggleMobileMenu);
}

if (closeMobileMenuButton) {
    closeMobileMenuButton.addEventListener('click', toggleMobileMenu);
}

// Cerrar menú móvil al hacer clic en un enlace
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Inicializar el estado del navbar
handleScroll();