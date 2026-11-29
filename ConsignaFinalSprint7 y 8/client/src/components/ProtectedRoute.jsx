import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { usuario, token } = useAuth();
  const location = useLocation();

  if (!usuario || !token) {
    return (
      <Navigate
        to="/login"
        state={{ desde: location.pathname }}
        replace
      />
    );
  }

  if (usuario.rol !== 'admin') {
    return (
      <section className="contacto">
        <div className="container">
          <p className="estado-error">Acceso denegado. Se requiere rol de administrador.</p>
        </div>
      </section>
    );
  }

  return children;
}

export default ProtectedRoute;
