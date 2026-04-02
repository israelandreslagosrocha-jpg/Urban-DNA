// =====================
// 🚀 MAIN SCRIPT Y NAVEGACIÓN
// =====================

function showSection(sectionName) {
    const welcomePanel = document.getElementById('welcome-panel');
    const productsPanel = document.getElementById('products-panel');
    const contactPanel = document.getElementById('contact-panel');

    // Ocultar todos los paneles
    if (welcomePanel) welcomePanel.style.display = 'none';
    if (productsPanel) productsPanel.style.display = 'none';
    if (contactPanel) contactPanel.style.display = 'none';

    // Mostrar según sección
    switch (sectionName) {
        case 'inicio':
            if (welcomePanel) welcomePanel.style.display = 'block';
            if (productsPanel) productsPanel.style.display = 'block';
            renderProductos(productos, 8);
            break;
        case 'tienda':
            if (productsPanel) productsPanel.style.display = 'block';
            filter('all');
            break;
        case 'coleccion':
            if (productsPanel) productsPanel.style.display = 'block';
            renderCategories();
            break;
        case 'contacto':
            if (contactPanel) contactPanel.style.display = 'block';
            break;
    }

    // Actualizar menú activo
    document.querySelectorAll('.navbar__link').forEach(link => {
        link.classList.remove('navbar__link--active');
        if (link.dataset.section === sectionName) {
            link.classList.add('navbar__link--active');
        }
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Navbar links
    document.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            if (section) {
                showSection(section);
            }
        });
    });

    // Start Menu links
    document.querySelectorAll('.start-menu__item').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            if (section) {
                showSection(section);
            }
            const menu = document.getElementById('start-menu');
            if (menu) menu.classList.remove('start-menu--active');
        });
    });

    // Toggle User Panel
    window.toggleUserPanel = function () {
        const panel = document.getElementById('user-panel');
        if (panel) {
            panel.classList.toggle('user-panel--expanded');
        }
    };

    // Cargar Catálogo inicial limitado para inicio
    renderProductos(productos, 8);

    // Establecer categoría activa por defecto
    document.querySelectorAll('.category-list__btn').forEach(btn => {
        btn.classList.remove('category-list__btn--active');
        if (btn.textContent.includes('Todo')) {
            btn.classList.add('category-list__btn--active');
        }
    });

    // Iniciar Winamp
    const randomIndex = Math.floor(Math.random() * playlist.length);
    loadTrack(randomIndex);
});
