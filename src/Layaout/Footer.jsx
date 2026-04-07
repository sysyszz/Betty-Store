import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>BETTY SHOP</h3>
                    <p>Tienda Ecomoda es un negocio dedicado a la venta de productos inspirados en la telenovela Yo soy Betty, la fea. Ofrece artículos como ropa, accesorios, papelería y productos coleccionables relacionados con los personajes y la historia de la famosa empresa Ecomoda. La tienda busca brindar a los fans productos originales y divertidos que recuerden momentos icónicos de la novela.</p>
                    <div className="social-links">
                        <span>Síguenos en:</span>
                        <div className="social-icons">
                            <span>📘</span>
                            <span>📷</span>
                            <span>🐦</span>
                        </div>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Nuestras Características</h4>
                    <ul>
                        <li>100% Orgánico</li>
                        <li>Entrega Fresca</li>
                        <li>Productos Locales</li>
                        <li>Sostenible</li>
                        <li>Sin Químicos</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Contacto Rápido</h4>
                    <div className="contact-quick">
                        <p>WhatsApp: {import.meta.env.VITE_WHATSAPP_NUMERO}</p>
                        <p>Email: {import.meta.env.VITE_EMAIL}</p>
                        <p>{import.meta.env.VITE_ADDRESS}</p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>© {currentYear} Organi.Live. Todos los derechos reservados. Hecho con ❤️ para un mundo más saludable.</p>
                    <div className="footer-badges">
                        <span className="badge">Certificado Orgánico</span>
                        <span className="badge">Eco-Friendly</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
