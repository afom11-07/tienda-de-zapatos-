document.addEventListener('DOMContentLoaded', () => {
    // Navegación: resalta el enlace activo al hacer clic

    
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });


    // Comprar: muestra alerta al hacer clic en "Comprar"
    const buyButtons = document.querySelectorAll('.card .btn-primary');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const product = btn.closest('.card').querySelector('.card-title').textContent;
            alert(`¡Has agregado "${product}" al carrito!`);
        });
    });

    let carrito = 0;

const botonesComprar = document.querySelectorAll(".btn-primary");

botonesComprar.forEach(boton => {
    boton.addEventListener("click", () => {
        carrito++;
        alert(`Añadiste un producto al carrito. Total: ${carrito}`);
    });
});

    // Galería: efecto de zoom al pasar el ratón sobre las imágenes
    const galleryImages = document.querySelectorAll('#galeria img');
    galleryImages.forEach(img => {
        img.style.transition = 'transform 0.3s';
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.08)';
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
});