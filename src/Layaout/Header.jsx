import React from 'react';
import Cart from '../Modulos/Cart/Components/cart';

const Header = () => {
    return (
        <header className="app-header">
            <div className="header-content">
                <h1 className="header-title">BETTY STORE</h1>
                <Cart />
            </div>
        </header>
    );
};

export default Header;
