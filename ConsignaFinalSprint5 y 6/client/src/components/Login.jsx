import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setCargando(true);

    try {
      await login(email, password);
      navigate(location.state?.desde || '/productos', { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="contacto">
      <div className="container">
        <h1 className="seccion__titulo">Ingresar</h1>
        <form className="contacto__formulario" onSubmit={handleSubmit}>
          <div className="contacto__grupo">
            <label className="contacto__label" htmlFor="email">
              Email
            </label>
            <input
              className="contacto__input"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={cargando}
            />
          </div>
          <div className="contacto__grupo">
            <label className="contacto__label" htmlFor="password">
              Contraseña
            </label>
            <input
              className="contacto__input"
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={cargando}
            />
          </div>
          {error && <p className="estado-error">{error}</p>}
          <button className="contacto__boton" type="submit" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Login;
