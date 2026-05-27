/* ===========================
   MENÚ HAMBURGUESA
   =========================== */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

/* ===========================
   SMOOTH SCROLL
   =========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ===========================
   PROGRESO DE CURSOS
   =========================== */
const moduloChecks = document.querySelectorAll('.modulo-check');

moduloChecks.forEach(check => {
    check.addEventListener('change', updateProgreso);
});

function updateProgreso() {
    const cursosCards = document.querySelectorAll('.curso-card');

    cursosCards.forEach(card => {
        const checks = card.querySelectorAll('.modulo-check');
        const checkedCount = Array.from(checks).filter(c => c.checked).length;
        const totalCount = checks.length;
        const percentage = Math.round((checkedCount / totalCount) * 100);

        const progresoFill = card.querySelector('.progreso-fill');
        const progresoText = card.querySelector('.progreso-text');

        progresoFill.style.width = percentage + '%';
        progresoText.textContent = percentage + '% completado';
    });
}

/* ===========================
   FORMULARIO DE CONTACTO
   =========================== */
const formularioContacto = document.getElementById('formularioContacto');

if (formularioContacto) {
    formularioContacto.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const telefono = this.querySelector('input[type="tel"]').value;
        const mensaje = this.querySelector('textarea').value;

        const mailtoLink = `mailto:marlonelielp@gmail.com?subject=Nuevo%20mensaje%20de%20${encodeURIComponent(nombre)}&body=Nombre:%20${encodeURIComponent(nombre)}%0AEmail:%20${encodeURIComponent(email)}%0ATelefono:%20${encodeURIComponent(telefono)}%0A%0AMensaje:%0A${encodeURIComponent(mensaje)}`;

        window.location.href = mailtoLink;

        this.reset();
        mostrarNotificacion('Enviando correo... 📧');
    });
}

/* ===========================
   NOTIFICACIONES
   =========================== */
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #00d4ff, #8338ec);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 10px 40px rgba(0, 212, 255, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => notificacion.remove(), 500);
    }, 3000);
}

/* ===========================
   ANIMACIÓN AL DESPLAZAR
   =========================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.servicio-card, .beneficio, .portfolio-item, .testimonio-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

/* ===========================
   NAVBAR TRANSPARENTE AL SCROLLEAR
   =========================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = '0 10px 40px rgba(0, 212, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});

/* ===========================
   CONTADOR DE ESTADÍSTICAS
   =========================== */
let statsAnimated = false;

function animarEstadisticas() {
    if (statsAnimated) return;

    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const finalValue = stat.textContent.replace(/[^0-9]/g, '');
        let currentValue = 0;
        const increment = Math.ceil(finalValue / 50);

        const interval = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                currentValue = finalValue;
                clearInterval(interval);
            }
            stat.textContent = currentValue + (stat.textContent.match(/[^0-9]/g) || []).join('');
        }, 20);
    });

    statsAnimated = true;
}

const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            animarEstadisticas();
        }
    });
    statsObserver.observe(statsSection);
}

/* ===========================
   EFECTOS INTERACTIVOS EN BOTONES
   =========================== */
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

/* ===========================
   ANIMACIÓN PARALAX SUAVE
   =========================== */
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.shape');
    const scrollY = window.scrollY;

    shapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${scrollY * 0.1 * (index + 1)}px)`;
    });
});

/* ===========================
   EFECTO GLOW AL PASAR MOUSE
   =========================== */
document.querySelectorAll('.servicio-card, .beneficio, .testimonio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

/* ===========================
   VALIDACIÓN DE FORMULARIO
   =========================== */
if (formularioContacto) {
    const inputs = formularioContacto.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#00d4ff';
            } else if (this.hasAttribute('required')) {
                this.style.borderColor = '#ff006e';
            }
        });
    });
}

/* ===========================
   CARGAR ANIMACIONES
   =========================== */
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* ===========================
   SCROLL REVEAL MEJORADO
   =========================== */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.servicio-card, .beneficio, .portfolio-item, .testimonio-card, .curso-card');

    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.style.opacity = '1';
            reveal.style.transform = 'translateY(0)';
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

/* ===========================
   BOTONES INTERACTIVOS CON SONIDO VISUAL
   =========================== */
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-whatsapp').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const pulse = document.createElement('span');
        pulse.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(1);
            animation: pulseOut 0.6s ease-out;
            pointer-events: none;
        `;

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        pulse.style.width = pulse.style.height = size + 'px';
        pulse.style.left = e.clientX - rect.left - size / 2 + 'px';
        pulse.style.top = e.clientY - rect.top - size / 2 + 'px';

        this.style.position = 'relative';
        this.style.overflow = 'visible';
        this.appendChild(pulse);

        setTimeout(() => pulse.remove(), 600);
    });
});

/* ===========================
   ATAJOS DE TECLADO
   =========================== */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

/* ===========================
   DETECCIÓN DE PREFERENCIA OSCURA
   =========================== */
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.style.colorScheme = 'dark';
}

/* ===========================
   LAZY LOADING DE IMÁGENES
   =========================== */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

/* ===========================
   ANIMACIÓN CSS PERSONALIZADA
   =========================== */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @keyframes pulseOut {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .servicio-card:hover {
        box-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
    }

    .portfolio-item:hover {
        box-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
    }
`;
document.head.appendChild(style);

/* ===========================
   SOPORTE PARA EVENTOS
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Nexora - Página cargada correctamente');
    console.log('🚀 ¿Necesitas ayuda? Contacta por WhatsApp: +505 8573 7649');
});

/* ===========================
   MANEJO DE ERRORES
   =========================== */
window.addEventListener('error', (event) => {
    console.error('Error detectado:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Promise rechazada:', event.reason);
});
