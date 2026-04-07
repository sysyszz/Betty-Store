import React, { useState, useEffect } from 'react';
import { fetchSheetData } from '../utils/googleSheetsService';
import {
  searchProducts,
  filterByCategory,
  sortProducts
} from "../Hooks/productFilters";
import { useCart } from '../../../context/CartContext';

const GoogleSheetIntegration = () => {

  const { addToCart } = useCart();
  // 📦 ESTADOS PRINCIPALES
  // ==============================
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ==============================
  // 🔎 FILTROS Y BÚSQUEDA
  // ==============================
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("name");

  // ==============================
  // 📄 PAGINACIÓN
  // ==============================
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
  const [totalPages, setTotalPages] = useState(1);

  // ==============================
  // 💰 FORMATEO DE PRECIOS
  // ==============================
  const formatPrice = (price) => {
    return Math.round(price).toLocaleString('es-ES');
  };

  // ==============================
  // 🚀 CARGA INICIAL
  // ==============================
  useEffect(() => {
    loadProducts();
  }, []);

  // ==============================
  // 🔄 APLICAR FILTROS AUTOMÁTICAMENTE
  // ==============================
  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, selectedCategory, sortOption]);

  // ==============================
  // 📥 OBTENER PRODUCTOS
  // ==============================
  const loadProducts = async () => {
    try {

      setLoading(true);
      setError(null);

      const data = await fetchSheetData();
      setProducts(data);

    } catch (err) {

      setError('Error al cargar productos');
      console.error('Error:', err);

    } finally {

      setLoading(false);

    }
  };

  // ==============================
  // 🔍 FILTRAR Y ORDENAR PRODUCTOS
  // ==============================
  const filterAndSortProducts = () => {

    let result = [...products];

    result = searchProducts(result, searchTerm);
    result = filterByCategory(result, selectedCategory);
    result = sortProducts(result, sortOption);

    setFilteredProducts(result);

    // actualizar paginación
    setCurrentPage(1);
    setTotalPages(Math.max(1, Math.ceil(result.length / productsPerPage)));

  };

  // ==============================
  // 📄 PRODUCTOS PAGINADOS
  // ==============================
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // ==============================
  // ⏳ LOADING
  // ==============================
  if (loading) {
    return (
      <div className="products-section">
        <h2>Nuestros Productos</h2>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Cargando productos orgánicos...</p>
        </div>
      </div>
    );
  }

  // ==============================
  // ❌ ERROR
  // ==============================
  if (error) {
    return (
      <div className="products-section">
        <h2>Nuestros Productos</h2>
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3 className="error-title">Error al cargar productos</h3>
          <p className="error-message">{error}</p>
          <button onClick={loadProducts} className="retry-btn">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  // ==============================
  // 🎨 RENDER PRINCIPAL
  // ==============================
  return (

    <div className="products-section">

      <h2>Nuestros Productos</h2>

      {/* ==============================
          🔎 BUSQUEDA Y FILTROS
      ============================== */}
      <div className="search-filters">

        <div className="search-row">

          <div className="search-input">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">Todas las categorías</option>

            {[...new Set(products.map(p => p.category))].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}

          </select>

          <select
            className="filter-select"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="name">Ordenar por nombre</option>
            <option value="price-asc">Menor precio</option>
            <option value="price-desc">Mayor precio</option>
            <option value="stock">Más stock</option>
          </select>

        </div>

      </div>

      {/* ==============================
          🧺 GRID DE PRODUCTOS
      ============================== */}
      <div className="products-grid">

        {currentProducts.map((product) => {

          const isOutOfStock = product.stock <= 0;
          const isLowStock = product.stock <= 5 && product.stock > 0;

          return (

            <div key={product.id} className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>

              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=Producto+Orgánico';
                  }}
                />

                {isOutOfStock && <div className="stock-overlay">Agotado</div>}
                {isLowStock && <div className="low-stock-badge">¡Últimas unidades!</div>}

              </div>

              <div className="product-info">

                <h3 className="product-name">{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-price">
                  ${formatPrice(product.price)}
                </div>

                <div className="product-actions">

                  <button
                    disabled={isOutOfStock}
                    onClick={() => addToCart(product, 1)}
                    className="add-to-cart-btn"
                  >
                    {isOutOfStock ? 'Agotado' : 'Agregar al Carrito'}
                  </button>

                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ==============================
          📄 PAGINACIÓN
      ============================== */}
      {totalPages > 1 && (

        <div className="pagination">

          <button
            className="page-btn"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Anterior
          </button>

          <span className="page-info">
            Página {currentPage} de {totalPages}
          </span>

          <button
            className="page-btn"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Siguiente
          </button>

        </div>

      )}

      {/* ==============================
          🚫 SIN RESULTADOS
      ============================== */}
      {filteredProducts.length === 0 && (

        <div className="no-products">
          <p>No se encontraron productos.</p>
        </div>

      )}

    </div>

  );

};

export default GoogleSheetIntegration;

