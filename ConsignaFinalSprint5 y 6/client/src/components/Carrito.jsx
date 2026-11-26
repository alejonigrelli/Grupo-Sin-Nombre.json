import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Carrito() {
  const { carrito, vaciar, total } = useCart();

  return (
    <section className="seccion">
      <div className="container">
        <h1 className="seccion__titulo">Tu Carrito</h1>
        {carrito.length === 0 ? (
          <p style={{ textAlign: 'center' }}>El carrito está vacío.</p>
        ) : (
          <>
            <div className="carrito-lista">
              {carrito.map((item) => (
                <div key={item._id || item.id} className="carrito-item">
                  <span className="carrito-item__nombre">{item.nombre}</span>
                  <span className="carrito-item__cantidad">x{item.cantidad}</span>
                  <span className="carrito-item__precio">
                    ${(item.precio * item.cantidad).toLocaleString('es-AR')}
                  </span>
                </div>
              ))}
            </div>
            <p className="carrito-total">
              Total: ${total.toLocaleString('es-AR')}
            </p>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <button
                type="button"
                className="detalle__boton detalle__boton--volver"
                onClick={vaciar}
              >
                Vaciar Carrito
              </button>
            </div>
          </>
        )}
        <div style={{ textAlign: 'center' }}>
          <Link to="/productos" className="detalle__boton">
            Seguir comprando
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Carrito;
