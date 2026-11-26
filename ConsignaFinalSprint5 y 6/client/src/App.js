import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import Carrito from './components/Carrito';
import ContactForm from './components/ContactForm';
import AdminCrearProducto from './components/AdminCrearProducto';
import AdminEditarProducto from './components/AdminEditarProducto';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import { API_URL } from './config';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Fetch a GET /api/productos
  useEffect(() => {
    fetch(`${API_URL}/api/productos`)
      .then(res => {
        if (!res.ok) throw new Error('Error al obtener productos');
        return res.json();
      })
      .then(data => {
        setProductos(data);
        setCargando(false);
      })
      .catch(err => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  const handleProductoCreado = (nuevoProducto) => {
    setProductos(prev => [nuevoProducto, ...prev]);
  };

  // Reemplaza el producto editado en la lista para que el catálogo muestre los cambios sin recargar
  const handleProductoActualizado = (productoActualizado) => {
    setProductos(prev =>
      prev.map(p => (p._id === productoActualizado._id ? productoActualizado : p))
    );
  };

  // Quita el producto eliminado del catálogo
  const handleProductoEliminado = (id) => {
    setProductos(prev => prev.filter(p => p._id !== id));
  };

  const productosDestacados = productos.filter(p => p.destacado === true || p.stock > 0).slice(0, 4);

  return (
    <Router>
      <div className="App">
        <Navbar />

        <main>
          <Routes>
            {/* Ruta / — Inicio */}
            <Route
              path="/"
              element={
                <>
                  <section className="hero">
                    <h1 className="hero__titulo">Muebles con estilo para tu hogar</h1>
                    <p className="hero__subtitulo">Fabricados en madera maciza con la mejor calidad artesanal</p>
                    <Link to="/productos" className="hero__boton">Ver Catálogo</Link>
                  </section>

                  <section className="seccion">
                    <div className="container">
                      <h2 className="seccion__titulo">Productos Destacados</h2>
                      {cargando && <p>Cargando productos destacados...</p>}
                      {error && <p className="estado-error">Error: {error}</p>}
                      {!cargando && !error && (
                        productosDestacados.length === 0 ? (
                          <p style={{ textAlign: 'center' }}>No hay productos destacados por el momento.</p>
                        ) : (
                          <div className="productos-grilla">
                            {productosDestacados.map(producto => (
                              <ProductCard
                                key={producto._id || producto.id}
                                producto={producto}
                              />
                            ))}
                          </div>
                        )
                      )}
                    </div>
                  </section>
                </>
              }
            />

            {/* Ruta /productos — Catálogo */}
            <Route
              path="/productos"
              element={
                <ProductList
                  productos={productos}
                  cargando={cargando}
                  error={error}
                />
              }
            />

            {/* Ruta /productos/:id — Detalle dinámico */}
            <Route
              path="/productos/:id"
              element={
                <ProductDetail
                  onProductoEliminado={handleProductoEliminado}
                />
              }
            />

            {/* Ruta /contacto — Formulario */}
            <Route path="/contacto" element={<ContactForm />} />

            {/* Ruta /login — Inicio de sesión */}
            <Route path="/login" element={<Login />} />

            {/* Ruta /admin/crear-producto — Alta de producto */}
            <Route
              path="/admin/crear-producto"
              element={
                <ProtectedRoute>
                  <AdminCrearProducto onProductoCreado={handleProductoCreado} />
                </ProtectedRoute>
              }
            />

            {/* Ruta /admin/editar-producto/:id — Edición de producto */}
            <Route
              path="/admin/editar-producto/:id"
              element={
                <ProtectedRoute>
                  <AdminEditarProducto onProductoActualizado={handleProductoActualizado} />
                </ProtectedRoute>
              }
            />

            {/* Ruta /carrito — Carrito de compras */}
            <Route
              path="/carrito"
              element={<Carrito />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
