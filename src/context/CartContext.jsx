import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // ✓ Agregar producto al carrito
    const addToCart = (product, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
    };

    // ✓ Quitar producto del carrito
    const removeFromCart = (productId) => {
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    };

    // ✓ Cambiar cantidad de un producto
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    };

    // ✓ Vaciar carrito completo
    const clearCart = () => {
        setCartItems([]);
    };

    // ✓ Obtener cantidad de un producto específico
    const getItemQuantity = (productId) => {
        const item = cartItems.find((item) => item.id === productId);
        return item ? item.quantity : 0;
    };

    // ✓ Obtener cantidad total de productos
    const getTotalItems = () =>
        cartItems.reduce((total, item) => total + item.quantity, 0);

    // ✓ Obtener precio total
    const getTotalPrice = () =>
        cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    // ✓ Enviar pedido por WhatsApp
    const sendToWhatsApp = () => {
        if (cartItems.length === 0) {
            alert('El carrito está vacío');
            return;
        }

        // Crear mensaje formateado
        let mensaje = '🛒 *PEDIDO DE COMPRA*\n\n';
        mensaje += '📦 *Productos:*\n';

        cartItems.forEach((item) => {
            const subtotal = (item.price * item.quantity).toFixed(2);
            mensaje += `• ${item.name}\n`;
            mensaje += `  Cantidad: ${item.quantity}x\n`;
            mensaje += `  Precio: $${item.price.toFixed(2)} c/u\n`;
            mensaje += `  Subtotal: $${subtotal}\n\n`;
        });

        const total = getTotalPrice().toFixed(2);
        mensaje += `━━━━━━━━━━━━━━━━━\n`;
        mensaje += `💰 *TOTAL: $${total}*\n`;
        mensaje += `━━━━━━━━━━━━━━━━━\n`;
        mensaje += `\n¿Confirmas tu pedido?`;

        // Número de WhatsApp desde .env
        const numeroWhatsApp = import.meta.env.VITE_WHATSAPP_NUMERO;
        
        // Crear enlace de WhatsApp
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
        
        // Abrir WhatsApp en nueva pestaña
        window.open(urlWhatsApp, '_blank');
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getItemQuantity,
                getTotalItems,
                getTotalPrice,
                sendToWhatsApp,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart debe usarse dentro de un CartProvider');
    }
    return context;
};

export default CartContext;
