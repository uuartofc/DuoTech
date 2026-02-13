// Variáveis globais do carrossel
let slideIndex = 0;
let slideInterval;
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const carousel = document.getElementById('carousel');

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Iniciar carrossel automático
    iniciarCarrossel();
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleScroll);
    
    // Smooth scroll para links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleSmoothScroll);
    });
    
    // Formulário de contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletter);
    }
    
    // Menu mobile
    const menuMobile = document.querySelector('.menu-mobile');
    if (menuMobile) {
        menuMobile.addEventListener('click', toggleMobileMenu);
    }
    
    // Observer para animações de entrada
    observeCards();
    
    // Fechar menu mobile ao clicar em link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
});

// Funções do Carrossel
function iniciarCarrossel() {
    mostrarSlide(slideIndex);
    slideInterval = setInterval(autoAvancar, 5000); // Muda a cada 5 segundos
}

function autoAvancar() {
    mudarSlide(1);
}

function mudarSlide(n) {
    pararAutoAvancar();
    mostrarSlide(slideIndex += n);
    reiniciarAutoAvancar();
}

function irParaSlide(n) {
    pararAutoAvancar();
    mostrarSlide(slideIndex = n);
    reiniciarAutoAvancar();
}

function mostrarSlide(n) {
    if (!slides.length) return;
    
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    
    // Mover carrossel
    carousel.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    // Atualizar dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === slideIndex);
    });
}

function pararAutoAvancar() {
    clearInterval(slideInterval);
}

function reiniciarAutoAvancar() {
    slideInterval = setInterval(autoAvancar, 5000);
}

// FAQ Toggle
function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    if (!faqItem) return;
    
    faqItem.classList.toggle('active');
    const icon = element.querySelector('i');
    if (icon) {
        icon.classList.toggle('fa-plus');
        icon.classList.toggle('fa-minus');
    }
}

// Scroll handling
function handleScroll() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
}

// Smooth scroll
function handleSmoothScroll(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Formulário de contato
function handleContactForm(e) {
    e.preventDefault();
    
    // Coletar dados
    const formData = {
        nome: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        telefone: this.querySelector('input[type="tel"]')?.value || '',
        mensagem: this.querySelector('textarea').value
    };
    
    // Validar dados básicos
    if (!formData.nome || !formData.email || !formData.mensagem) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Simular envio (substituir por chamada AJAX real)
    console.log('Dados do formulário:', formData);
    
    // Feedback visual
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    this.reset();
}

// Newsletter
function handleNewsletter(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    if (!email) {
        alert('Por favor, insira seu email.');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Por favor, insira um email válido.');
        return;
    }
    
    console.log('Newsletter signup:', email);
    alert('Obrigado por se inscrever! Você receberá nossas novidades em breve.');
    this.reset();
}

// Validação de email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Menu mobile
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
        this.querySelector('i').classList.toggle('fa-bars');
        this.querySelector('i').classList.toggle('fa-times');
    }
}

function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.querySelector('.menu-mobile i');
    if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuIcon.classList.add('fa-bars');
        menuIcon.classList.remove('fa-times');
    }
}

// Observer para animações
function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.glass-card').forEach(card => {
        observer.observe(card);
    });
}

// Controles do carrossel com teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        mudarSlide(-1);
    } else if (e.key === 'ArrowRight') {
        mudarSlide(1);
    }
});

// Pausar carrossel quando o mouse estiver sobre ele
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', pararAutoAvancar);
    carouselContainer.addEventListener('mouseleave', reiniciarAutoAvancar);
}

// Controles de toque para mobile
let touchStartX = 0;
let touchEndX = 0;

if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    carouselContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left
            mudarSlide(1);
        } else {
            // Swipe right
            mudarSlide(-1);
        }
    }
}

// Tornar funções globais para uso no HTML
window.mudarSlide = mudarSlide;
window.irParaSlide = irParaSlide;
window.toggleFAQ = toggleFAQ;

// Prevenir comportamento padrão de arrastar imagens
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
});

// Atualizar ano no copyright
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
}