// =====================
// 🪟 CONTROL DE VENTANAS FLOTANTES
// =====================

function minimizeWindow(windowId) {
    const win = document.getElementById(windowId);
    if (win) {
        win.style.display = 'none';
        updateTaskbarButton(windowId, false);
    }
}

function restoreWindow(windowId) {
    const win = document.getElementById(windowId);
    if (win) {
        win.style.display = ''; // Fallback to CSS display: flex
        updateTaskbarButton(windowId, true);
    }
}

function updateTaskbarButton(windowId, isActive) {
    const taskbarBtnId = 'taskbar-' + windowId.replace('main-window', 'main').replace('-window', '');
    const taskbarBtn = document.getElementById(taskbarBtnId);
    const menuBtn = document.getElementById('btn-' + windowId);

    if (taskbarBtn) {
        if (isActive) taskbarBtn.classList.add('taskbar__item--active');
        else taskbarBtn.classList.remove('taskbar__item--active');
    }

    if (menuBtn) {
        if (isActive) menuBtn.classList.add('start-menu__window-btn--active');
        else menuBtn.classList.remove('start-menu__window-btn--active');
    }
}

function toggleWindowFromMenu(windowId) {
    const win = document.getElementById(windowId);
    if (win) {
        if (win.style.display === 'none') {
            restoreWindow(windowId);
        } else {
            minimizeWindow(windowId);
        }
    }
    const menu = document.getElementById('start-menu');
    if (menu) {
        menu.classList.remove('start-menu--active');
    }
}

function maximizeWindow(windowId) {
    const win = document.getElementById(windowId);
    if (win) {
        if (win.dataset.maximized === 'true') {
            win.style.top = win.dataset.prevTop;
            win.style.left = win.dataset.prevLeft;
            win.style.width = win.dataset.prevWidth;
            win.style.height = win.dataset.prevHeight;
            win.dataset.maximized = 'false';
            win.style.zIndex = win.dataset.prevZIndex;
        } else {
            win.dataset.prevTop = win.style.top;
            win.dataset.prevLeft = win.style.left;
            win.dataset.prevWidth = win.style.width;
            win.dataset.prevHeight = win.style.height;
            win.dataset.prevZIndex = win.style.zIndex;

            // Bring to front
            win.style.zIndex = 999;

            win.style.top = '2vh';
            win.style.left = '2vw';
            win.style.width = '96vw';
            win.style.height = '90vh';
            win.dataset.maximized = 'true';
        }
    }
}

function closeWindow(windowId) {
    const win = document.getElementById(windowId);
    if (win) {
        win.style.display = 'none';
        updateTaskbarButton(windowId, false);
    }
}

// Drag and drop para ventanas
let dragWindow = null;
let dragOffsetX = 0;
let dragOffsetY = 0;

function startDrag(e, windowId) {
    dragWindow = document.getElementById(windowId);
    if (dragWindow) {
        const rect = dragWindow.getBoundingClientRect();
        dragWindow.style.transform = 'none';
        dragOffsetX = e.clientX - rect.left;
        dragOffsetY = e.clientY - rect.top;
        document.addEventListener('mousemove', doDrag);
        document.addEventListener('mouseup', stopDrag);
    }
}

function doDrag(e) {
    if (dragWindow) {
        dragWindow.style.position = 'fixed';
        const leftPx = e.clientX - dragOffsetX;
        const topPx = e.clientY - dragOffsetY;

        const vw = (leftPx / window.innerWidth) * 100;
        const vh = (topPx / window.innerHeight) * 100;

        dragWindow.style.left = vw + 'vw';
        dragWindow.style.top = vh + 'vh';
    }
}

function stopDrag() {
    dragWindow = null;
    document.removeEventListener('mousemove', doDrag);
    document.removeEventListener('mouseup', stopDrag);
}

// Redimensionar ventanas
let resizeWindow = null;
let resizeStartX = 0;
let resizeStartY = 0;
let resizeStartWidth = 0;
let resizeStartHeight = 0;

function startResizeFromHandle(e, windowId) {
    e.preventDefault();
    e.stopPropagation();
    resizeWindow = document.getElementById(windowId);
    if (resizeWindow) {
        resizeStartX = e.clientX;
        resizeStartY = e.clientY;
        resizeStartWidth = parseInt(getComputedStyle(resizeWindow).width);
        resizeStartHeight = parseInt(getComputedStyle(resizeWindow).height);
        document.addEventListener('mousemove', doResizeFromHandle);
        document.addEventListener('mouseup', stopResizeFromHandle);
    }
}

function doResizeFromHandle(e) {
    if (!resizeWindow) return;
    const dx = e.clientX - resizeStartX;
    const dy = e.clientY - resizeStartY;
    const newWidthPx = Math.max(200, resizeStartWidth + dx);
    const newHeightPx = Math.max(150, resizeStartHeight + dy);

    const vw = Math.max(10, (newWidthPx / window.innerWidth) * 100);
    const vh = Math.max(10, (newHeightPx / window.innerHeight) * 100);

    resizeWindow.style.width = vw + 'vw';
    resizeWindow.style.height = vh + 'vh';
}

function stopResizeFromHandle() {
    resizeWindow = null;
    document.removeEventListener('mousemove', doResizeFromHandle);
    document.removeEventListener('mouseup', stopResizeFromHandle);
}
