// =====================
// 🛍️ CATÁLOGO Y RENDERIZADO
// =====================

function renderProductos(lista = productos, limit = null) {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = "";

    const displayList = limit ? lista.slice(0, limit) : lista;

    displayList.forEach(producto => {
        const card = document.createElement("div");
        card.className = "product-card" + (producto.glow ? " product-card--glow" : "");

        const isEmoji = producto.img && producto.img.length <= 10;
        const imgContent = isEmoji
            ? producto.img
            : `<img src="${producto.img}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/200x200/1a1a2e/00ff88?text=${encodeURIComponent(producto.nombre)}'">`;

        card.innerHTML = `
            <div class="product-card__img-container">${imgContent}</div>
            <h4 class="product-card__title">${producto.nombre}</h4>
            <div class="product-card__price">$${producto.precio.toLocaleString("es-CL")}</div>
            <div class="product-card__tag">${producto.cat}</div>
            ${producto.glow ? '<div class="product-card__glow-indicator">💫 BRILLA</div>' : ''}
            <button class="product-card__add-btn" onclick="agregarAlCarrito(${producto.id})">+ Agregar</button>
        `;

        grid.appendChild(card);
    });
}

function filter(categoria) {
    if (categoria === "all") {
        renderProductos(productos);
    } else {
        const filtrados = productos.filter(p => p.cat === categoria);
        renderProductos(filtrados);
    }

    // Resaltar botón activo
    document.querySelectorAll('.category-list__btn').forEach(btn => {
        btn.classList.remove('category-list__btn--active');
        if (btn.textContent.toLowerCase().includes(categoria) ||
            (categoria === 'all' && btn.textContent.includes('Todo'))) {
            btn.classList.add('category-list__btn--active');
        }
    });
}

function buscarProductos(termino) {
    termino = termino.toLowerCase().trim();

    if (termino === '') {
        renderProductos(productos);
        return;
    }

    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(termino) ||
        p.cat.toLowerCase().includes(termino)
    );

    renderProductos(resultados);

    const grid = document.getElementById('products-grid');
    if (grid && resultados.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 20px;">No se encontraron productos</p>';
    }
}

function renderCategories() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = "";

    const categorias = [
        { id: 'emo', nombre: 'EMO', img: 'assets/img/emo.png', color: '#ff0066' },
        { id: 'punk', nombre: 'PUNK', img: 'assets/img/punk.png', color: '#ffcc00' },
        { id: 'goth', nombre: 'GOTH', img: 'assets/img/goth.png', color: '#9900cc' },
        { id: 'urban', nombre: 'URBAN', img: 'assets/img/urban.png', color: '#ff3300' },
        { id: 'hiphop', nombre: 'HIPHOP', img: 'assets/img/hiphop.png', color: '#00ccff' }
    ];

    categorias.forEach(cat => {
        const card = document.createElement("div");
        card.className = "category-card";
        card.style.setProperty('--cat-color', cat.color);

        card.innerHTML = `
            <div class="category-card__img-container">
                <img src="${cat.img}" alt="${cat.nombre}">
            </div>
            <div class="category-card__content">
                <h3 class="category-card__title">${cat.nombre}</h3>
                <span class="category-card__link">Ver Colección</span>
            </div>
        `;

        card.onclick = () => filter(cat.id);
        grid.appendChild(card);
    });
}
