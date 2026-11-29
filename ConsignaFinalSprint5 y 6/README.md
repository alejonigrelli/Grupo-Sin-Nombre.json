# Mueblería Hermanos Jota — Grupo Sin Nombre

## Integrantes
- Gabriel Ollier
- Ivan Mariano Yamin
- Justo Cardilli
- Sebastian Farnochi
- Alejo Nigrelli

## Aplicación desplegada
- **Frontend:** [Mueblería Hermanos Jota](https://grupo-sin-nombrejson-client.vercel.app/)
- **Backend / API:** [Render](https://grupo-sin-nombre-json.onrender.com/)
- **Productos:** [GET /api/productos](https://grupo-sin-nombre-json.onrender.com/api/productos)

## Tecnologías
- **Frontend:** React, Create React App, React Router y Context API.
- **Backend:** Node.js, Express y MongoDB Atlas con Mongoose.
- **Autenticación:** JWT y bcrypt.

## Arquitectura
```text
/
├── backend/          # Servidor Node.js + Express + Mongoose + MongoDB Atlas
│   ├── data/
│   │   └── productos.js     # Datos iniciales para sembrar la base de datos
│   ├── models/
│   │   ├── Product.js       # Modelo de productos
│   │   └── Usuario.js       # Modelo de usuarios
│   ├── middleware/
│   │   └── auth.js          # Verificación de token y rol admin
│   ├── routes/
│   │   ├── productos.js     # Rutas CRUD de productos
│   │   └── usuarios.js      # Registro, login y perfil
│   ├── public/
│   │   └── img/             # Imágenes de productos servidas estáticamente
│   ├── .env.example         # Plantilla de variables de entorno
│   ├── seed.js              # Script para cargar datos iniciales
│   └── index.js             # Servidor principal, conexión a MongoDB y middlewares
│
└── client/           # Aplicación React (create-react-app)
    ├── public/
    │   └── index.html
    ├── .env.example         # Plantilla con REACT_APP_API_URL
    ├── vercel.json          # Redirección de rutas de React para Vercel
    └── src/
        ├── context/
        │   ├── AuthContext.jsx
        │   └── CartContext.jsx
        ├── components/
        │   ├── Login.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── Carrito.jsx
        │   ├── Navbar.jsx
        │   ├── ProductList.jsx
        │   ├── ProductCard.jsx
        │   ├── ProductDetail.jsx
        │   ├── AdminCrearProducto.jsx
        │   └── AdminEditarProducto.jsx
        ├── config.js         # URL base de la API (REACT_APP_API_URL)
        ├── App.js            # Rutas de la aplicación
        └── index.js          # AuthProvider > CartProvider > App
```

## Instalación y ejecución

Clonar el repositorio y entrar a la carpeta del proyecto:
```bash
git clone https://github.com/alejonigrelli/Grupo-Sin-Nombre.json.git
cd "Grupo-Sin-Nombre.json/ConsignaFinalSprint5 y 6"
```

### Variables de entorno
Copiar `backend/.env.example` como `backend/.env` y completar localmente:

| Variable | Obligatoria | Descripción |
|---|---|---|
| `MONGODB_URI` | Sí | Cadena de conexión de MongoDB Atlas (Atlas → Connect → Drivers) |
| `JWT_SECRET` | Sí | Secreto utilizado para firmar los tokens de autenticación |
| `PORT` | No | Puerto del servidor. Render lo asigna automáticamente |

Para el frontend, copiar `client/.env.example` como `client/.env.local`:

| Variable | Obligatoria | Descripción |
|---|---|---|
| `REACT_APP_API_URL` | En producción | URL base del backend, sin barra final |

No compartan ni suban los archivos `.env` o `.env.local`. No incluyan sus valores en este README.

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
Abrir una terminal separada:
```bash
cd client
npm install
npm start
```

Luego abrir el navegador en **http://localhost:3000**

Antes de iniciar la aplicación, crear los archivos de entorno a partir de sus plantillas y completar las variables requeridas. El backend debe estar corriendo para que funcionen las peticiones del frontend.

## Despliegue

### Backend en Render (Web Service)
- **URL:** [https://grupo-sin-nombre-json.onrender.com](https://grupo-sin-nombre-json.onrender.com)
- **Root Directory:** `ConsignaFinalSprint5 y 6/backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment:** agregar `MONGODB_URI` y `JWT_SECRET`. Render define `PORT` automáticamente.
- En MongoDB Atlas → *Network Access*, permitir `0.0.0.0/0`, porque Render no tiene IP fija en el plan gratuito.

### Frontend en Vercel o Netlify
- **URL:** [https://grupo-sin-nombrejson-client.vercel.app](https://grupo-sin-nombrejson-client.vercel.app/)
- **Root / Base Directory:** `ConsignaFinalSprint5 y 6/client`
- **Build Command:** `npm run build`
- **Output / Publish Directory:** `build`
- **Environment:** agregar `REACT_APP_API_URL` con la URL del backend en Render (ej: `https://<servicio>.onrender.com`)

> La variable `REACT_APP_API_URL` se incorpora al momento del build: si se cambia, hay que volver a desplegar el frontend.

## Decisiones técnicas

- **Persistencia en MongoDB Atlas**: Se reemplazó el array estático local por una base de datos en la nube (MongoDB Atlas) usando Mongoose para definir el esquema y modelo `Product`.
- **API RESTful con CRUD completo**: Se implementaron los endpoints en `routes/productos.js` (`GET /`, `GET /:id`, `POST /` con respuesta 201, `PUT /:id`, `DELETE /:id`) con validación y manejo centralizado de errores.
- **Variables de entorno (.env)**: Configuración segura de credenciales mediante `dotenv`, protegiendo la cadena de conexión en `.gitignore`.
- **React Router DOM**: Se implementó un sistema de navegación profesional con rutas declarativas (`/`, `/productos`, `/productos/:id`, `/contacto`, `/admin/crear-producto`, `/admin/editar-producto/:id`, `/carrito`) utilizando `BrowserRouter`, `Routes`, `Route`, `Link` y `NavLink`.
- **Rutas dinámicas con useParams**: La vista de detalle `/productos/:id` obtiene el identificador de la URL para solicitar el producto puntual al backend y renderizarlo.
- **Navegación programática con useNavigate**: Al registrar un producto en `/admin/crear-producto`, la aplicación valida los datos, hace el `POST` al backend y redirige al usuario automáticamente al catálogo.
- **Formularios controlados**: Validación en tiempo real en el formulario de contacto, en el alta y en la edición de productos.
- **CRUD completo desde el frontend**: En `/admin/editar-producto/:id` el formulario se precarga con `GET` y guarda con `PUT`, y luego redirige al detalle. Desde el detalle se puede eliminar un producto (con confirmación y `DELETE`), que redirige al catálogo. En ambos casos el estado global se actualiza sin recargar la página, y el producto eliminado también se quita del carrito.
- **URL de la API configurable**: `src/config.js` lee `REACT_APP_API_URL`, así el mismo código funciona en local y apuntando al backend desplegado en Render.

> El backend está en el plan gratis de Render: la primera carga puede tardar un minuto.