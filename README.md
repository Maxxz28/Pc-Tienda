# PC-Tienda

Tienda de componentes de PC, periféricos y monitores hecha con React y Vite. El catálogo y los usuarios se guardan en Firebase. Incluye carrito, pedidos, favoritos, reseñas, cupones y un panel de administración.

## Demo

- Sitio: https://pc-tienda.vercel.app
- Repositorio: https://github.com/Maxxz28/Pc-Tienda

## Tecnologías

- React 19 + Vite
- React Router 7
- Firebase Authentication y Cloud Firestore
- React-Bootstrap y Bootstrap 5
- styled-components
- React Icons
- React Helmet Async
- SweetAlert2 y React Toastify

## Funcionalidades

- Catálogo con búsqueda en vivo, filtros por categoría y subcategoría, orden por precio o puntuación y paginación.
- Carrito con control de stock, persistencia en `localStorage` y checkout que genera la orden en Firestore.
- Registro e inicio de sesión con Firebase, con recuperación de contraseña por correo. El perfil, el checkout, los favoritos y el panel admin requieren sesión.
- Historial de pedidos con seguimiento de estados y cancelación mientras el pedido siga pendiente.
- Favoritos y reseñas con estrellas para cada usuario.
- Cupones de descuento por porcentaje o monto fijo.
- Panel de administración con resumen de ventas, alertas de stock bajo, CRUD de productos, pedidos, clientes, reseñas y cupones.
- Metadatos y datos estructurados por producto para buscadores.
- Diseño responsive con tema claro y oscuro.

## Requisitos

- Node.js 20.19 o superior
- npm
- Una cuenta de Firebase

## Instalación

```bash
git clone https://github.com/Maxxz28/Pc-Tienda.git
cd Pc-Tienda
npm install
```

Después hay que configurar Firebase y crear el archivo `.env.local` (ver abajo). Luego:

```bash
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Configuración de Firebase

1. Crear un proyecto en [console.firebase.google.com](https://console.firebase.google.com/).
2. En **Authentication**, habilitar el método **Correo electrónico/contraseña**.
3. Crear una base de datos en **Firestore** y publicar las reglas del archivo `firestore.rules`.
4. Registrar una app web en la configuración del proyecto y copiar los datos de `firebaseConfig`.
5. Crear `.env.local` a partir de `.env.example` y completar las variables:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Vite lee las variables al iniciar, así que hay que reiniciar `npm run dev` después de crear el archivo.

### Usuario administrador

El rol no se asigna desde la aplicación. Después de registrarte, abrí la colección `usuarios` en Firestore, buscá tu documento y cambiá el campo `rol` de `user` a `admin`. Al volver a iniciar sesión aparece la opción **Panel Admin** en el navbar.

Para cargar los productos de ejemplo, entrá a `/admin` y usá el botón de importar catálogo.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualizar el build |
| `npm run lint` | Revisar el código con ESLint |
| `npm test` | Ejecutar los tests con Vitest |

## Estructura

```
src/
  components/   Componentes de la interfaz
  context/      Carrito, autenticación, favoritos y tema
  pages/        Vistas de la aplicación
  services/     Acceso a Firebase
  styles/       Estilos globales
  utils/        Funciones auxiliares
api/            Función para enviar el recibo por email
public/         Imágenes y catálogo inicial
```

## Deploy

El proyecto está publicado en Vercel y se actualiza con cada push a `main`. Para publicarlo por separado, se importa el repositorio en Vercel, se cargan las variables `VITE_FIREBASE_*` y se configura `npm run build` con `dist` como carpeta de salida.

El envío del recibo por email es opcional. Si se configura `RESEND_API_KEY` en Vercel, el correo se envía al confirmar la compra; si no, el pedido se guarda igual.

## Créditos

Las imágenes del catálogo incluyen material de Wikimedia Commons con licencias CC BY, CC BY-SA, CC0 y dominio público. La atribución por archivo está en `public/img/nuevos/CREDITOS.md`.

Proyecto realizado para la entrega final del curso de React de Talento Tech.
