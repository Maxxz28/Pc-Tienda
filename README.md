# PC-Tienda - E-commerce de hardware

Aplicación de comercio electrónico desarrollada con **React + Vite** para la venta de componentes de PC, periféricos y monitores. Incluye catálogo con búsqueda y paginación, carrito de compras, autenticación de usuarios, pedidos, favoritos, reseñas, cupones de descuento y un panel de administración con métricas, gráficos y exportación a CSV.

## Demo

- **Sitio publicado:** https://pc-tienda.vercel.app
- **Repositorio:** https://github.com/Maxxz28/Pc-Tienda

## Stack

- **React 19** + **Vite 8**
- **React Router 7** (rutas públicas y protegidas)
- **Firebase Authentication** (registro e inicio de sesión con email y contraseña)
- **Cloud Firestore** (catálogo de productos y perfiles de usuario)
- **SweetAlert2** (modales de confirmación y feedback)
- **React Toastify** (notificaciones)
- **React-Bootstrap + Bootstrap 5** (grillas, tablas, modales, formularios y paginación responsiva)
- **styled-components** (estilos por componente con tema claro/oscuro)
- **React Icons** (íconos)
- **React Helmet Async** (título y meta description por página)

## Funcionalidades

### Carrito de compras
- Context API (`CartContext`) con estado global y persistencia en `localStorage`.
- Agregar, eliminar y vaciar el carrito.
- Control de stock y cálculo de totales.
- Checkout con datos de facturación y generación de orden en Firestore.

### Pedidos y perfil
- Cada compra se guarda en la colección `pedidos` con sus productos, total, datos de envío y fecha.
- Historial de compras en `/perfil` con el estado de cada pedido.
- Estados: pendiente, enviado, entregado y cancelado.
- El cliente puede cancelar su pedido mientras siga **pendiente**.
- Al confirmar la compra se valida el stock real de cada producto para no vender de más.
- Cuando el admin marca un pedido como “enviado”, el stock se descuenta automáticamente una sola vez.
- Si un pedido con stock descontado se cancela, las unidades vuelven al catálogo.

### Autenticación
- Registro e inicio de sesión contra **Firebase Authentication**.
- Validación de contraseña (mínimo 8 caracteres, una mayúscula y un número o símbolo).
- Sesión persistente mediante `onAuthStateChanged`.
- Rutas protegidas: `/favoritos`, `/checkout`, `/perfil` y `/admin`.
- Panel de administración restringido al rol `admin`.

### Panel de administración
- **Resumen** con métricas, ventas de los últimos 6 meses en gráfico de barras y ranking de productos más vendidos.
- Alta de productos con formulario controlado y validaciones (nombre, precio > 0, stock ≥ 0, descripción e imagen).
- Edición completa de productos existentes.
- Eliminación con modal de confirmación.
- Importación inicial del catálogo de ejemplo a Firestore.
- Búsqueda en vivo y paginación.
- Pestaña de pedidos con filtro por estado, búsqueda y detalle completo de cada compra.
- Cambio de estado de los pedidos, descuento de stock al enviar y reposición al cancelar.
- **Reseñas**: moderación de todas las opiniones con opción de eliminarlas.
- **Clientes**: listado de usuarios registrados con cantidad de pedidos, total gastado y último pedido.
- **Cupones**: alta, activación/desactivación y eliminación de códigos de descuento.
- Exportación del catálogo y de los pedidos a CSV.
- Indicadores de carga (spinners) y mensajes de error claros.

### Favoritos
- Cada usuario puede guardar productos con el corazón desde las tarjetas y el detalle.
- Página `/favoritos` con los productos guardados y contador en el navbar.
- Los favoritos se guardan por usuario en Firestore.

### Reseñas
- Puntuación de 1 a 5 estrellas y comentario en cada producto.
- Promedio de estrellas visible en las tarjetas y en el detalle.
- Cada usuario puede editar o eliminar su propia reseña.
- El admin puede moderar y borrar cualquier reseña desde el panel.

### Cupones
- Códigos de descuento por porcentaje o monto fijo.
- Se aplican desde el checkout antes de generar la orden.
- El descuento queda guardado en el pedido junto al código usado.
- El admin puede crear, activar/desactivar y eliminar cupones.

### Recibo por email
- Al confirmar una compra se intenta enviar el recibo al correo ingresado.
- El envío usa una función serverless (`api/send-receipt.js`) con [Resend](https://resend.com/).
- Si no hay clave configurada, el pedido se guarda igual y el recibo queda disponible en “Mis pedidos”.

### Catálogo
- Búsqueda en tiempo real desde la barra de navegación.
- Filtros por categoría y subcategoría.
- Ordenamiento por precio.
- Paginación de resultados.
- Manejo de estados de carga, error y "sin resultados".

### Diseño y experiencia
- Layout responsivo con grillas de **React-Bootstrap** (`Container`, `Row`, `Col`).
- Estilos encapsulados con **styled-components** y variables CSS para el tema claro/oscuro.
- Íconos de **React Icons** en toda la interfaz.
- Metadatos dinámicos por ruta con **React Helmet Async** (`<title>` y `meta description`).
- Página institucional **Nuestro Equipo** (`/nosotros`) enlazada desde el navbar y el footer.

## Requisitos

- **Node.js 18 o superior** (recomendado 20+)
- **npm**
- Una cuenta de **Firebase** (gratuita)

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/Maxxz28/Pc-Tienda.git
cd Pc-Tienda

# 2. Instalar dependencias
npm install

# 3. Configurar Firebase (ver sección siguiente)

# 4. Levantar el entorno de desarrollo
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Configuración de Firebase

### 1. Crear el proyecto

1. Entrá a [console.firebase.google.com](https://console.firebase.google.com/) y creá un proyecto nuevo.
2. Podés desactivar Google Analytics para simplificar.

### 2. Habilitar Authentication

1. En el menú lateral: **Compilación → Authentication → Comenzar**.
2. En la pestaña **Sign-in method**, habilitá **Correo electrónico/contraseña**.

### 3. Crear la base de datos

1. En el menú lateral: **Compilación → Firestore Database → Crear base de datos**.
2. Elegí la ubicación y el modo **producción**.
3. En la pestaña **Reglas**, pegá el contenido del archivo [`firestore.rules`](./firestore.rules) y publicá.

Las reglas permiten:
- Lectura pública del catálogo y de las reseñas.
- Escritura de productos solo para usuarios con rol `admin`.
- Cada usuario puede leer y crear su propio perfil, sin poder auto-asignarse el rol de administrador. El admin puede leer todos los perfiles para la pestaña **Clientes**.
- Pedidos, favoritos y reseñas por usuario; el admin ve y gestiona todos.
- El cliente solo puede cancelar su propio pedido mientras está pendiente.
- Los cupones se leen con sesión iniciada y solo el admin los modifica.

### 4. Registrar la app web y obtener las credenciales

1. En **Configuración del proyecto → General → Tus apps**, hacé clic en el ícono `</>`.
2. Registrá la app con un nombre (por ejemplo `pc-tienda-web`).
3. Copiá los valores de `firebaseConfig`.

### 5. Crear el archivo `.env.local`

Copiá el archivo de ejemplo y completá los valores:

```bash
cp .env.example .env.local
```

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

> Vite solo lee las variables de entorno al iniciar, así que **reiniciá `npm run dev`** después de crear el archivo.
>
> Si falta alguna variable, la aplicación muestra una pantalla con los pasos de configuración en lugar del sitio.

### 6. Crear el usuario administrador

El rol se asigna desde Firestore, no desde el código:

1. Registrate normalmente desde `/login` con el correo que va a ser administrador.
2. En **Firestore Database → usuarios**, abrí el documento cuyo `email` coincide con esa cuenta.
3. Cambiá el campo `rol` de `user` a `admin`.
4. Cerrá sesión y volvé a iniciar sesión: aparece la opción **Panel Admin** en la barra de navegación.

### 7. Cargar el catálogo inicial

1. Iniciá sesión con la cuenta administradora y entrá a `/admin`.
2. Si la colección `productos` está vacía, vas a ver el botón **Importar catálogo inicial (40 productos)**.
3. Ese botón carga `public/productos.json` en Firestore. Después podés editar, agregar o eliminar productos desde el mismo panel.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto |

## Estructura del proyecto

```
├── public/
│   ├── img/                  # Imágenes del catálogo
│   ├── favicon.svg           # Ícono del sitio
│   ├── robots.txt            # Reglas de indexación (SEO)
│   └── productos.json        # Catálogo de ejemplo para la carga inicial
├── api/
│   └── send-receipt.js       # Función serverless que envía el recibo por email
├── src/
│   ├── components/
│   │   ├── AdminCoupons/     # Alta y gestión de cupones
│   │   ├── AdminCustomers/   # Listado de clientes con sus compras
│   │   ├── AdminDashboard/   # Métricas y gráficos del panel
│   │   ├── AdminOrders/      # Tabla y detalle de pedidos
│   │   ├── AdminReviews/     # Moderación de reseñas
│   │   ├── FavoriteButton/   # Corazón para guardar favoritos
│   │   ├── Item/             # Tarjeta de producto
│   │   ├── ItemCount/        # Selector de cantidad
│   │   ├── ItemDetailContainer/
│   │   ├── ItemListContainer/# Catálogo con filtros y paginación
│   │   ├── Layout/           # Header y Footer
│   │   ├── Navbar/           # Navegación, buscador y carrito
│   │   ├── ProductFormModal/ # Alta y edición de productos
│   │   ├── ProtectedRoute/   # Rutas protegidas y por rol
│   │   ├── RatingStars/      # Estrellas y promedio de reseñas
│   │   ├── Seo/              # Título y meta description por página
│   │   ├── SetupScreen/      # Guía si falta la configuración
│   │   └── Spinner/          # Indicador de carga reutilizable
│   ├── context/
│   │   ├── AuthContext.jsx   # Sesión con Firebase Auth
│   │   ├── CartContext.jsx   # Carrito
│   │   ├── FavoritesContext.jsx # Favoritos del usuario
│   │   ├── ThemeContext.jsx  # Tema claro/oscuro
│   │   ├── auth.js           # createContext de autenticación
│   │   ├── cart.js
│   │   ├── favorites.js
│   │   └── theme.js
│   ├── pages/                # Home, Cart, Checkout, Login, Profile, Favorites, Admin, Contacto, Equipo, NotFound
│   ├── services/
│   │   ├── firebase.js       # Inicialización de Firebase
│   │   ├── products.js       # CRUD de productos en Firestore
│   │   ├── orders.js         # Pedidos, stock y cancelaciones
│   │   ├── favorites.js      # Favoritos por usuario
│   │   ├── reviews.js        # Reseñas y promedios
│   │   ├── coupons.js        # Cupones de descuento
│   │   └── users.js          # Perfiles de usuario
│   ├── styles/
│   │   └── GlobalStyles.js   # Estilos globales y variables de tema (styled-components)
│   └── utils/                # Errores de Firebase, compresión de imágenes, fechas y CSV
├── firestore.rules           # Reglas de seguridad
└── .env.example              # Variables de entorno de ejemplo
```

## Modelo de datos en Firestore

### `productos`

```json
{
  "title": "Logitech G203",
  "price": 35000,
  "stock": 5,
  "category": "perifericos",
  "subcategory": "mouse",
  "description": "Mouse ergonómico de alta precisión.",
  "image": "/img/perifericos/mouse/1.webp",
  "creadoEn": "<timestamp>"
}
```

### `usuarios`

```json
{
  "nombre": "Nombre del usuario",
  "email": "usuario@ejemplo.com",
  "rol": "user",
  "creadoEn": "<timestamp>"
}
```

### `pedidos`

```json
{
  "userId": "<uid>",
  "userName": "Nombre del usuario",
  "userEmail": "usuario@ejemplo.com",
  "items": [{ "id": "<producto>", "title": "...", "price": 35000, "quantity": 2 }],
  "subtotal": 70000,
  "descuento": 7000,
  "cupon": "BIENVENIDO10",
  "total": 63000,
  "datos": { "nombre": "...", "apellido": "...", "telefono": "...", "email": "..." },
  "estado": "pendiente",
  "stockDescontado": false,
  "creadoEn": "<timestamp>"
}
```

### `favoritos`

```json
{
  "userId": "<uid>",
  "productId": "<producto>",
  "creadoEn": "<timestamp>"
}
```

### `resenas`

```json
{
  "productId": "<producto>",
  "userId": "<uid>",
  "userName": "Nombre del usuario",
  "rating": 5,
  "comment": "Muy buen producto.",
  "creadoEn": "<timestamp>",
  "actualizadoEn": "<timestamp>"
}
```

### `cupones`

```json
{
  "codigo": "BIENVENIDO10",
  "tipo": "porcentaje",
  "valor": 10,
  "activo": true,
  "creadoEn": "<timestamp>"
}
```

> El ID del documento es el código en mayúsculas (por ejemplo `BIENVENIDO10`).

## Recibo por email (opcional)

Para que el recibo llegue de verdad al cliente:

1. Creá una cuenta gratuita en [resend.com](https://resend.com/) y generá una **API Key**.
2. En Vercel, entrá a **Settings → Environment Variables** y agregá:
   - `RESEND_API_KEY`: tu clave de Resend.
   - `RECEIPT_FROM` (opcional): remitente, por ejemplo `PC-Tienda <recibos@tudominio.com>`.
3. Volvé a desplegar el proyecto.

> Sin dominio verificado, Resend solo permite enviar al correo de la cuenta. Para enviar a cualquier cliente hay que verificar un dominio en Resend. Si no configurás nada, la tienda sigue funcionando y muestra el recibo en “Mis pedidos”.

## Despliegue

### Vercel

El proyecto ya está publicado en **https://pc-tienda.vercel.app** (proyecto `pc-tienda`, cuenta `maxxz`) y conectado al repositorio **https://github.com/Maxxz28/Pc-Tienda**.

Cada push a la rama `main` dispara un deploy automático en Vercel.

Para desplegar manualmente después de un cambio:

```bash
npm run build
npx vercel --prod
```

Pasos para publicar desde cero:

1. Importá el repositorio en [vercel.com](https://vercel.com/).
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Cargá las seis variables `VITE_FIREBASE_*` en **Settings → Environment Variables** (Production, Preview y Development).
4. En Firebase Console, agregá el dominio de Vercel (`pc-tienda.vercel.app`) en **Authentication → Settings → Authorized domains**.
5. El archivo `vercel.json` incluido redirige todas las rutas a `index.html` para que funcione `BrowserRouter`.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Agregar las variables de entorno y un redirect `/* → /index.html 200`.

## Solución de problemas

| Problema | Causa probable | Solución |
|---|---|---|
| Aparece la pantalla de configuración | Faltan variables de entorno | Completar `.env.local` y reiniciar `npm run dev` |
| `auth/invalid-api-key` | Credenciales incorrectas | Verificar los valores de `firebaseConfig` |
| `permission-denied` al guardar productos | El usuario no tiene rol `admin` | Cambiar `rol` a `admin` en Firestore y volver a iniciar sesión |
| `permission-denied` en Cupones, Clientes o al cancelar | Reglas de Firestore viejas | Volver a publicar `firestore.rules` en la consola de Firebase |
| No llega el recibo por email | Falta la clave de Resend o el dominio no está verificado | Configurar `RESEND_API_KEY` en Vercel y verificar el dominio en Resend |
| El catálogo está vacío | No se importaron los productos | Entrar a `/admin` e importar el catálogo inicial |
| 404 al refrescar una ruta en producción | Falta el rewrite SPA | Usar `vercel.json` / redirect de Netlify |
| Las imágenes subidas no se ven | Documento mayor a 1 MB | Las imágenes se comprimen automáticamente; usar archivos JPG/PNG chicos |

## Créditos de imágenes

Las fotos del catálogo ampliado incluyen material de Wikimedia Commons con licencias
CC BY, CC BY-SA, CC0 y dominio público. La atribución completa por archivo está en
[`public/img/nuevos/CREDITOS.md`](public/img/nuevos/CREDITOS.md).

## Autor

Proyecto desarrollado como entrega final del curso de React de Talento Tech.
