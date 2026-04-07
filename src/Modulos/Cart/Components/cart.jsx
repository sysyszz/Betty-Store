import React, { useState } from 'react';
import { useCart } from '../../../context/CartContext';
import './cart.css';

export default function Cart() {
    const { cartItems, updateQuantity, removeFromCart, clearCart, getTotalPrice, getTotalItems, sendToWhatsApp } = useCart();
    const [showCart, setShowCart] = useState(false);

    // Función para formatear precios sin decimales y con puntos como separadores de miles
    const formatPrice = (price) => {
        return Math.round(price).toLocaleString('es-ES');
    };

    if (!showCart) {
        return (
            <button className="cart-toggle" onClick={() => setShowCart(true)}>
                Carrito ({getTotalItems()})
            </button>
        );
    }

    return (
        <div className="cart-modal">
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Tu Carrito</h2>
                    <button className="close-btn" onClick={() => setShowCart(false)}>×</button>
                </div>

                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <p>El carrito está vacío</p>
                        <button className="btn-close" onClick={() => setShowCart(false)}>Volver a comprar</button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cartItems.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <div className="item-info">
                                        <h4>{item.name}</h4>
                                        <p className="item-price">${formatPrice(item.price)}</p>
                                    </div>

                                    <div className="item-quantity">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="qty-btn"
                                        >
                                            −
                                        </button>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                                            className="qty-input"
                                            min="1"
                                        />
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="qty-btn"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="item-subtotal">
                                        <p>${formatPrice(item.price * item.quantity)}</p>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="btn-remove"
                                    >
                                        x
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <div className="summary-row">
                                <span>Subtotal:</span>
                                <span>${formatPrice(getTotalPrice())}</span>
                            </div>
                            <div className="summary-row total">
                                <span>Total:</span>
                                <span>${formatPrice(getTotalPrice())}</span>
                            </div>
                            <p className="items-count">({getTotalItems()} productos)</p>
                        </div>

                        <div className="cart-actions">
                            <button className="btn-clear" onClick={clearCart}>
                                Vaciar Carrito
                            </button>
                            <button className="btn-whatsapp" onClick={sendToWhatsApp}>
                                Enviar por WhatsApp
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
