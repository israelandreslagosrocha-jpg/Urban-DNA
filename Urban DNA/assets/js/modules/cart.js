// =====================
// 🛒 CARRITO Y PEDIDOS
// =====================

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    if (carrito[id]) {
        carrito[id].cantidad++;
    } else {
        carrito[id] = { producto, cantidad: 1 };
    }

    // Log product addition
    console.log(`→ Añadí ${producto.nombre} (cantidad: ${carrito[id].cantidad}) - $${(producto.precio * carrito[id].cantidad).toLocaleString('es-CL')}`);

    actualizarCarrito();

    // Mostrar en chat
    const chat = document.getElementById("chat-historial");
    if (chat) {
        const msg = document.createElement("p");
        msg.className = "msn-window__msg--user";
        msg.textContent = `→ Agregué ${producto.nombre} al carrito`;
        chat.appendChild(msg);
        chat.scrollTop = chat.scrollHeight;
    }
}

function actualizarCantidad(id, nuevaCantidad) {
    nuevaCantidad = parseInt(nuevaCantidad);
    if (!carrito[id] || isNaN(nuevaCantidad) || nuevaCantidad < 1) {
        if (nuevaCantidad === 0) eliminarProducto(id);
        return;
    }

    carrito[id].cantidad = nuevaCantidad;
    actualizarCarrito();
}

function eliminarProducto(id) {
    if (!carrito[id]) return;

    const nombre = carrito[id].producto.nombre;
    const cantidad = carrito[id].cantidad;
    const subtotal = carrito[id].producto.precio * cantidad;

    delete carrito[id];

    // Log product removal
    console.log(`✗ Eliminé ${nombre} (cantidad: ${cantidad}) - se restarán $${subtotal.toLocaleString('es-CL')}`);

    actualizarCarrito();

    const chat = document.getElementById("chat-historial");
    if (chat) {
        const msg = document.createElement("p");
        msg.className = "msn-window__msg--user";
        msg.textContent = `→ Eliminé ${nombre} del carrito`;
        chat.appendChild(msg);
        chat.scrollTop = chat.scrollHeight;
    }
}

function actualizarCarrito() {
    const panels = [
        { count: "cart-window-count", subtotal: "cart-window-subtotal", total: "cart-window-total", items: "cart-window-items", discount: "cart-window-discount", discountAmount: "cart-window-discount-amount" }
    ];

    let totalItems = 0;
    let subtotal = 0;
    Object.values(carrito).forEach(item => {
        totalItems += item.cantidad;
        subtotal += item.producto.precio * item.cantidad;
    });

    // Calcular descuento: 10% si > $50.000, 20% si > $100.000
    let descuento = 0;
    let descuentoMonto = 0;
    let porcentaje = 0;

    if (subtotal > 100000) {
        porcentaje = 20;
        descuento = 0.20;
        descuentoMonto = Math.round(subtotal * 0.20);
    } else if (subtotal > 50000) {
        porcentaje = 10;
        descuento = 0.10;
        descuentoMonto = Math.round(subtotal * 0.10);
    } else {
        porcentaje = 0;
        descuento = 0;
        descuentoMonto = 0;
    }

    console.log(`🛒 CARRITO - Subtotal ANTES: $${subtotal} | Descuento: ${porcentaje}% | Monto: -$${descuentoMonto}`);
    console.log(`🛒 CARRITO - Total DESPUÉS: $${subtotal - descuentoMonto}`);

    const total = subtotal - descuentoMonto;

    // update each display (sidebar panel and floating window)
    panels.forEach(p => {
        const countEl = document.getElementById(p.count);
        const subtotalEl = document.getElementById(p.subtotal);
        const totalEl = document.getElementById(p.total);
        const itemsEl = document.getElementById(p.items);
        const discountEl = document.getElementById(p.discount);
        const discountAmountEl = document.getElementById(p.discountAmount);

        if (countEl) countEl.textContent = totalItems;
        if (subtotalEl) {
            subtotalEl.textContent = "$" + subtotal.toLocaleString("es-CL");
        }
        if (totalEl) {
            totalEl.textContent = "$" + total.toLocaleString("es-CL");
        }

        // Mostrar descuento aplicado
        if (discountEl && discountAmountEl) {
            console.log(`DEBUG: subtotal=${subtotal}, porcentaje=${porcentaje}%, descuentoMonto=${descuentoMonto}`);
            if (descuentoMonto > 0) {
                discountEl.setAttribute('style', 'display: block !important;');
                discountAmountEl.textContent = `-$${descuentoMonto.toLocaleString("es-CL")} (${porcentaje}%)`;
            } else {
                discountEl.setAttribute('style', 'display: none;');
            }
        }

        if (itemsEl) {
            if (Object.keys(carrito).length === 0) {
                itemsEl.innerHTML = '<p class="cart-panel__empty">Carrito vacío</p>';
            } else {
                itemsEl.innerHTML = Object.values(carrito).map(item => `
                    <div class="cart-item">
                        <div class="cart-item__info">
                            <div class="cart-item__name">${item.producto.nombre}</div>
                            <div class="cart-item__qty">
                                <button class="cart-item__qty-btn" onclick="actualizarCantidad(${item.producto.id}, ${item.cantidad - 1})">-</button>
                                <input class="cart-item__qty-input" type="number" value="${item.cantidad}" min="0" 
                                    onchange="actualizarCantidad(${item.producto.id}, this.value)"
                                    onkeyup="if(event.key==='Enter') actualizarCantidad(${item.producto.id}, this.value)">
                                <button class="cart-item__qty-btn" onclick="actualizarCantidad(${item.producto.id}, ${item.cantidad + 1})">+</button>
                            </div>
                            <div class="cart-item__price">$${(item.producto.precio * item.cantidad).toLocaleString("es-CL")}</div>
                        </div>
                        <div class="cart-item__actions">
                            <button class="cart-item__remove-btn" onclick="eliminarProducto(${item.producto.id})" title="Eliminar">×</button>
                        </div>
                    </div>
                `).join('');
            }
        }
    });
}

function calcularTotal() {
    let total = 0;
    Object.values(carrito).forEach(item => {
        total += item.producto.precio * item.cantidad;
    });

    // Descuento: 10% si > $50.000, 20% si > $100.000
    let descuento = 0;
    if (total > 100000) {
        descuento = 0.20;
    } else if (total > 50000) {
        descuento = 0.10;
    } else {
        descuento = 0;
    }

    console.log(`💰 PAGO - Total ANTES de descuento: $${total} | Descuento: ${descuento * 100}%`);

    const totalConDescuento = Math.round(total * (1 - descuento));
    console.log(`💰 PAGO - Total DESPUÉS de descuento: $${totalConDescuento}`);

    return totalConDescuento;
}

function realizarPedidoWeb() {
    if (Object.keys(carrito).length === 0) {
        showModal("Carrito Vacío", "<p>¡Tu carrito está vacío! Agrega productos primero antes de comprar.</p>");
        return;
    }

    let totalOriginal = 0;
    let totalItems = 0;
    const items = [];

    Object.values(carrito).forEach(item => {
        const subtotal = item.producto.precio * item.cantidad;
        totalOriginal += subtotal;
        totalItems += item.cantidad;
        items.push({ nombre: item.producto.nombre, cantidad: item.cantidad, precio: item.producto.precio, subtotal });
    });

    const total = calcularTotal();
    const ahorro = totalOriginal - total;

    // Complete console logging
    console.log("\n" + "=".repeat(50));
    console.log("RESUMEN DE PEDIDO");
    console.log("=".repeat(50));
    items.forEach((item, idx) => {
        console.log(`${idx + 1}. ${item.nombre} x${item.cantidad} = $${item.subtotal.toLocaleString('es-CL')}`);
    });
    console.log("-".repeat(50));
    console.log(`Subtotal: $${totalOriginal.toLocaleString('es-CL')}`);
    if (ahorro > 0) {
        console.log(`Descuento aplicado: -$${ahorro.toLocaleString('es-CL')}`);
    }
    console.log(`TOTAL: $${total.toLocaleString('es-CL')}`);
    console.log("=".repeat(50) + "\n");

    const chat = document.getElementById("chat-historial");
    if (chat) {
        chat.innerHTML += `
            <p class="msn-window__msg--system" style="color: #00aa00; font-weight: bold;">
                ★ PEDIDO CONFIRMADO ★<br>
                Items: ${totalItems}<br>
                Subtotal: $${totalOriginal.toLocaleString("es-CL")}<br>
                Total: $${total.toLocaleString("es-CL")}<br>
                ${ahorro > 0 ? `Ahorro: -$${ahorro.toLocaleString("es-CL")}` : ''}<br>
                ¡Gracias por tu compra!
            </p>
        `;
        chat.scrollTop = chat.scrollHeight;
    }

    showModal("¡Pedido Confirmado!", `
        <div style="text-align: left;">
            <p style="font-size: 16px; color: #00aa00; font-weight: bold; text-align: center;">¡Gracias por tu compra! 🎉</p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 10px 0;">
            <p><strong>Resumen:</strong></p>
            <ul style="list-style: none; padding: 0;">
                <li>★ Total Items: ${totalItems}</li>
                <li>★ Subtotal: $${totalOriginal.toLocaleString("es-CL")}</li>
                ${ahorro > 0 ? `<li style="color: #00aa00;">★ Descuento: -$${ahorro.toLocaleString("es-CL")}</li>` : ''}
            </ul>
            <p style="font-size: 15px; border-top: 2px solid #5ab890; padding-top: 5px; margin-top: 5px;">
                <strong>TOTAL A PAGAR: $${total.toLocaleString("es-CL")}</strong>
            </p>
            <p style="font-size: 11px; color: #666; margin-top: 10px; font-style: italic;">Tu pedido ha sido procesado exitosamente en URBAN D.N.A.</p>
        </div>
    `);

    carrito = {};
    actualizarCarrito();
}
