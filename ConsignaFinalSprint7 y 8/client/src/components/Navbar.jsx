import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { usuario, logout } = useAuth();
  const { cantidadTotal } = useCart();

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="header__logo">
          <img src="/img/productos/logo.svg" alt="Hermanos Jota" className="header__logo-img" />
          {' '}Hermanos Jota
        </Link>
        <nav className="header__nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Inicio
          </NavLink>
          <NavLink to="/productos" className={({ isActive }) => (isActive ? 'active' : '')}>
            Productos
          </NavLink>
          <NavLink to="/contacto" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contacto
          </NavLink>
          {usuario?.rol === 'admin' && (
            <NavLink to="/admin/crear-producto" className={({ isActive }) => (isActive ? 'active' : '')}>
              + Crear Producto
            </NavLink>
          )}
          {usuario ? (
            <>
              <span>Hola, {usuario.nombre}</span>
              <button
                type="button"
                onClick={logout}
                style={{
                  background: 'none',
                  border: 0,
                  color: 'inherit',
                  cursor: 'pointer',
                  font: 'inherit',
                  padding: 0
                }}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
              Ingresar
            </NavLink>
          )}
          <Link to="/carrito" className="header__carrito" aria-label="Carrito de compras">
            &#128722;
            <span className="header__carrito-contador">{cantidadTotal}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
