// Menu móvil
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", mobileMenu);
navLinks.forEach(n => n.addEventListener("click", closeMenu));

function mobileMenu() {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
}

function closeMenu() {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}

// Resaltar enlace activo en el menú
function setActiveNavLink() {
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-link");
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        const linkHref = link.getAttribute("href");
        
        // Para la página de inicio
        if (currentPage === "" || currentPage === "index.html") {
            if (linkHref === "index.html") {
                link.classList.add("active");
            }
        } 
        // Para otras páginas
        else if (linkHref === currentPage) {
            link.classList.add("active");
        }
    });
}

// Ejecutar cuando el DOM esté cargado
document.addEventListener("DOMContentLoaded", function() {
    setActiveNavLink();
    
    // Efecto de scroll suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animación para las tarjetas al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar tarjetas de características y equipo
    document.querySelectorAll('.feature-card, .team-member').forEach(el => {
        observer.observe(el);
    });
});

// Añadir animación CSS para las tarjetas
const style = document.createElement('style');
style.textContent = `
    .feature-card, .team-member {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    
    .feature-card.animate-in, .team-member.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);