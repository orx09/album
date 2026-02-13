// Función para entrar al sitio
function enterSite() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainContent = document.getElementById('mainContent');
    
    welcomeScreen.classList.add('hidden');
    
    setTimeout(() => {
        mainContent.classList.add('active');
    }, 1000);
}

// Función para abrir modal de foto
function openModal(imgSrc, photoNumber) {
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    
    modal.classList.add('active');
    modalImg.src = imgSrc;
    modalCaption.textContent = `Foto ${photoNumber}`;
    
    // Prevenir scroll del body cuando el modal está abierto
    document.body.style.overflow = 'hidden';
}

// Función para cerrar modal
function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    
    // Restaurar scroll del body
    document.body.style.overflow = 'auto';
}

// Agregar eventos a las fotos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Agregar click events a todas las fotos
    const photoCards = document.querySelectorAll('.photo-card');
    
    photoCards.forEach(card => {
        card.addEventListener('click', function() {
            const img = this.querySelector('img');
            const photoNumber = this.getAttribute('data-index');
            openModal(img.src, photoNumber);
        });
    });
    
    // Cerrar modal al hacer click fuera de la imagen
    const modal = document.getElementById('photoModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Animación de aparición progresiva para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar secciones para animación
    const sections = document.querySelectorAll('.song-section, .poem-section, .gallery-section, .final-message');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
    
    // Efecto de partículas de corazones al hacer scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            createFloatingHeart();
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);
});

// Función para crear corazones flotantes aleatorios
function createFloatingHeart() {
    if (Math.random() > 0.7) { // 30% de probabilidad
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.opacity = '0.7';
        heart.style.zIndex = '999';
        heart.style.pointerEvents = 'none';
        heart.style.transition = 'all 3s ease-out';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.bottom = '120vh';
            heart.style.opacity = '0';
            heart.style.transform = 'translateX(' + (Math.random() * 200 - 100) + 'px) rotate(' + (Math.random() * 360) + 'deg)';
        }, 100);
        
        setTimeout(() => {
            heart.remove();
        }, 3100);
    }
}

// Efecto de nieve de corazones al cargar (opcional, para darle más amor)
function createHeartSnow() {
    setInterval(() => {
        if (Math.random() > 0.95) {
            createFloatingHeart();
        }
    }, 500);
}

// Iniciar efecto de nieve de corazones después de entrar
setTimeout(() => {
    if (document.getElementById('mainContent').classList.contains('active')) {
        createHeartSnow();
    }
}, 2000);

// Animación suave al hacer click en los botones
document.addEventListener('click', function(e) {
    if (e.target.matches('.enter-btn') || e.target.matches('.spotify-btn')) {
        e.target.style.transform = 'scale(0.95)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 200);
    }
});

// Efecto de parallax en el fondo
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hearts = document.querySelector('.hearts-background');
    if (hearts) {
        hearts.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
    }
});

// Añadir efecto de brillo a los títulos al pasar el mouse
document.addEventListener('DOMContentLoaded', function() {
    const titles = document.querySelectorAll('.song-title, .poem-title, .gallery-title, .final-title');
    
    titles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 20px rgba(245, 87, 108, 0.8)';
        });
        
        title.addEventListener('mouseleave', function() {
            this.style.textShadow = '';
        });
    });
});

// Confetti de corazones cuando se abre el modal
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.innerHTML = '💕';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.fontSize = (Math.random() * 15 + 15) + 'px';
            confetti.style.opacity = '1';
            confetti.style.zIndex = '2001';
            confetti.style.pointerEvents = 'none';
            confetti.style.transition = 'all 2s ease-out';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.style.top = '120vh';
                confetti.style.opacity = '0';
                confetti.style.transform = 'rotate(' + (Math.random() * 720 - 360) + 'deg)';
            }, 100);
            
            setTimeout(() => {
                confetti.remove();
            }, 2100);
        }, i * 50);
    }
}

// Modificar la función openModal para incluir confetti
const originalOpenModal = openModal;
openModal = function(imgSrc, photoNumber) {
    originalOpenModal(imgSrc, photoNumber);
    createConfetti();
};