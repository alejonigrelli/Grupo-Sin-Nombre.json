import { createContext, useContext, useState } from 'react';
import { API_URL } from '../config';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(() => {
    const sesionGuardada = localStorage.getItem('sesion');
    return sesionGuardada ? JSON.parse(sesionGuardada) : null;
  });

  async function login(email, password) {
    const respuesta = await fetch(`${API_URL}/api/usuarios/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || 'No se pudo iniciar sesión');
    }

    localStorage.setItem('sesion', JSON.stringify(datos));
    setSesion(datos);
  }

  function logout() {
    localStorage.removeItem('sesion');
    setSesion(null);
  }

  const valor = {
    usuario: sesion ? sesion.usuario : null,
    token: sesion ? sesion.token : null,
    login,
    logout
  };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
