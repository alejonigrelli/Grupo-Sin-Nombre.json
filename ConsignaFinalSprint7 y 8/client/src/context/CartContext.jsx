import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const carritoGuardado = localStorage.getItem('carrito');
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  });

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  function agregar(producto) {
    const id = producto._id || producto.id;
    setCarrito((prev) => {
      const existe = prev.find((item) => (item._id || item.id) === id);
      if (existe) {
        return prev.map((item) =>
          (item._id || item.id) === id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  }

  function vaciar() {
    setCarrito([]);
  }

  function quitarProducto(id) {
    setCarrito((prev) => prev.filter((item) => (item._id || item.id) !== id));
  }

  const cantidadTotal = carrito.reduce((cantidad, item) => cantidad + item.cantidad, 0);
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <CartContext.Provider value={{ carrito, agregar, vaciar, cantidadTotal, total, quitarProducto }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
