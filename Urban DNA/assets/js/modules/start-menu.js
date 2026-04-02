// =====================
// 🟦 MENÚ INICIO WINDOWS Y RELOJ
// =====================

function toggleStartMenu() {
    const menu = document.getElementById('start-menu');
    if (menu) {
        menu.classList.toggle('start-menu--active');
    }
}

// Cerrar menú al hacer clic fuera
document.addEventListener('click', function (e) {
    const menu = document.getElementById('start-menu');
    const button = document.getElementById('start-button');
    if (menu && button) {
        if (!menu.contains(e.target) && !button.contains(e.target)) {
            menu.classList.remove('start-menu--active');
        }
    }
});

// =====================
// ⏰ RELOJ DE LA BARRA DE TAREAS
// =====================

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const clockEl = document.getElementById('taskbar-clock');
    if (clockEl) {
        clockEl.textContent = hours + ':' + minutes;
    }
}

// Actualizar reloj cada segundo
setInterval(updateClock, 1000);
updateClock(); // Llamada inicial

// Sistema de tiempo (día/noche) para el fondo
function updateTimeOfDay() {
    const hour = new Date().getHours();
    const timeLayer = document.getElementById('time-overlay');

    if (timeLayer) {
        if (hour >= 6 && hour < 18) {
            timeLayer.className = 'desktop-bg__layer desktop-bg__layer--time desktop-bg__layer--time-day';
        } else {
            timeLayer.className = 'desktop-bg__layer desktop-bg__layer--time desktop-bg__layer--time-night';
        }
    }

    setTimeout(updateTimeOfDay, 60000);
}

// Iniciar sistema de tiempo
updateTimeOfDay();
