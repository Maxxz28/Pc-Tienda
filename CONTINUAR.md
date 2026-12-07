# PC-Tienda — Documento para retomar el proyecto

> **Última actualización:** 7 de diciembre de 2026
> **Último commit:** `a5b7605` — *Agrega cupones, cancelación de pedidos, stock, gráficos, clientes y moderación de reseñas*
>
> Este archivo está pensado para que puedas continuar desde **cualquier PC**. Si no tenés el proyecto clonado, podés leerlo directo en GitHub:
> https://github.com/Maxxz28/Pc-Tienda/blob/main/CONTINUAR.md

---

## 1. Datos clave

| Dato | Valor |
|---|---|
| Sitio publicado | https://pc-tienda.vercel.app |
| Repositorio | https://github.com/Maxxz28/Pc-Tienda |
| Proyecto Firebase | `tiendapc-c3747` |
| Consola Firestore (reglas) | https://console.firebase.google.com/project/tiendapc-c3747/firestore/rules |
| Cuenta administradora | `maxpaz28220@gmail.com` (usuario **Maxxz**) |
| UID del admin | `3chzo5EpQLhvgidoYTlbCsFxDBw2` |
| Rol del admin | `admin` en la colección `usuarios` |
| Deploy | Automático: cada push a `main` despliega en Vercel |

> ⚠️ Las contraseñas y claves **no** se guardan en el repositorio. Ver la sección 3 para configurar la PC nueva.

---

## 2. Cómo retomar en otra PC

### Requisitos
- Node.js 18 o superior (recomendado 20+)
- npm
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/Maxxz28/Pc-Tienda.git
cd Pc-Tienda

# 2. Instalar dependencias
npm install

# 3. Crear el archivo de variables de entorno
#    Copiá .env.example como .env.local y completá los 6 valores
#    (ver sección 3)
cp .env.example .env.local

# 4. Levantar el entorno de desarrollo
npm run dev
```

La app queda en `http://localhost:5173`.

> Si falta alguna variable, la aplicación muestra una pantalla con los pasos de configuración en vez del sitio.

---

## 3. Variables de entorno (`.env.local`)

El archivo `.env.local` **no está en GitHub** (está ignorado por seguridad). En la PC nueva tenés que crearlo con estos 6 valores:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

**¿De dónde sacarlos?**

- **Opción A (más fácil):** Vercel → proyecto `pc-tienda` → **Settings → Environment Variables**. Ahí están las seis `VITE_FIREBASE_*`.
- **Opción B:** Firebase Console → ⚙️ **Configuración del proyecto → General → Tus apps → SDK setup and configuration**.

> La configuración web de Firebase no es secreta, pero igual conviene no subirla al repo.

### Email real (opcional)
Para que el recibo llegue por correo hace falta una cuenta gratuita de **Resend**:

1. Crear cuenta en https://resend.com y generar una **API Key**.
2. En Vercel → **Settings → Environment Variables**, agregar:
   - `RESEND_API_KEY` = tu clave.
   - `RECEIPT_FROM` (opcional) = por ejemplo `PC-Tienda <recibos@tudominio.com>`.
3. Volver a desplegar.

Sin esa clave, la compra funciona igual y el recibo queda en “Mis pedidos”.

---

## 4. Estado actual: todo lo implementado

### Catálogo y tienda
- [x] Catálogo de **40 productos** con imágenes, categorías y subcategorías.
- [x] Búsqueda desde el navbar, filtros por categoría y ordenamiento por precio.
- [x] Paginación y estados de carga / error / sin resultados.
- [x] Carrito con control de stock, persistencia y cálculo de totales.

### Cuentas y pedidos
- [x] Registro e inicio de sesión con Firebase Auth (email y contraseña).
- [x] Rutas protegidas: `/checkout`, `/perfil`, `/favoritos` y `/admin`.
- [x] Checkout con datos de facturación y creación de la orden en Firestore.
- [x] **Validación de stock real** antes de confirmar la compra.
- [x] Historial de compras en `/perfil` con estado de cada pedido.
- [x] **Cancelación por parte del cliente** mientras el pedido está pendiente.

### Favoritos y reseñas
- [x] Favoritos por usuario con corazón en tarjetas y detalle, página `/favoritos` y contador en el navbar.
- [x] Reseñas de 1 a 5 estrellas con comentario, promedio visible y edición/borrado propio.
- [x] **Moderación de reseñas desde el admin.**

### Cupones
- [x] Cupones por **porcentaje** o **monto fijo**, con activación/desactivación.
- [x] Se aplican en el checkout y el descuento queda guardado en el pedido.
- [x] Alta y gestión desde el panel de administración.
- [x] Cupón de ejemplo creado y activo: **`BIENVENIDO10`** (10% de descuento).

### Panel de administración
- [x] Pestaña **Resumen** con KPIs, gráfico de ventas de los últimos 6 meses y ranking de productos más vendidos.
- [x] CRUD completo de productos + importación inicial del catálogo.
- [x] Pestaña **Pedidos** con filtro, búsqueda, detalle y cambio de estado.
- [x] Pestaña **Reseñas** para moderar opiniones.
- [x] Pestaña **Clientes** con pedidos, total gastado y último pedido.
- [x] Pestaña **Cupones** para crear, activar/desactivar y eliminar.
- [x] Exportación de catálogo y pedidos a **CSV**.
- [x] Métricas: productos, sin stock, pedidos, pendientes, ventas totales y del mes.

### Reglas y seguridad
- [x] Reglas de Firestore **publicadas** (7/12/2026) con permisos por rol y por usuario.
- [x] El rol `admin` solo se asigna desde la consola de Firebase.
- [x] El cliente solo puede cancelar su pedido pendiente; el admin gestiona todos.

### Deploy
- [x] Publicado en Vercel con deploy automático desde `main`.
- [x] Función serverless `api/send-receipt.js` para el recibo por email.
- [x] `vercel.json` con rewrites para SPA y para no pisar `/api`.

---

## 5. Modelo de datos en Firestore

| Colección | Para qué sirve | ID del documento |
|---|---|---|
| `productos` | Catálogo | automático |
| `usuarios` | Perfiles y rol (`user` / `admin`) | UID de Firebase Auth |
| `pedidos` | Órdenes de compra | automático |
| `favoritos` | Productos guardados por usuario | `${uid}_${productId}` |
| `resenas` | Opiniones de productos | `${productId}_${userId}` |
| `cupones` | Códigos de descuento | el código en mayúsculas |

### Campos importantes de `pedidos`
```json
{
  "userId": "<uid>",
  "userName": "Nombre",
  "userEmail": "correo@ejemplo.com",
  "items": [{ "id": "<producto>", "title": "...", "price": 35000, "quantity": 2 }],
  "subtotal": 70000,
  "descuento": 7000,
  "cupon": "BIENVENIDO10",
  "total": 63000,
  "datos": { "nombre": "...", "apellido": "...", "telefono": "...", "email": "..." },
  "estado": "pendiente",
  "stockDescontado": false,
  "creadoEn": "<timestamp>",
  "actualizadoEn": "<timestamp>"
}
```

### Reglas de negocio del stock
- El stock se descuenta **una sola vez**, cuando el admin pasa el pedido a **“enviado”** (queda `stockDescontado: true`).
- Si un pedido con stock descontado pasa a **“cancelado”**, las unidades **vuelven** al catálogo.
- Cancelar un pedido **pendiente** no toca el stock (todavía no se había descontado).
- El checkout vuelve a validar el stock antes de crear la orden.

---

## 6. Reglas de Firestore

El archivo actualizado es [`firestore.rules`](./firestore.rules) y **ya está publicado**.

Si en el futuro se modifican las reglas:

1. Abrir https://console.firebase.google.com/project/tiendapc-c3747/firestore/rules
2. Seleccionar todo (Ctrl + A), borrar y pegar el contenido de `firestore.rules`.
3. Tocar **Publicar**.

---

## 7. Pruebas realizadas (QA manual)

Todas estas pruebas se hicieron en producción con la cuenta admin y **se borraron los datos de prueba** al terminar:

| Prueba | Resultado |
|---|---|
| Panel de Pedidos abre sin error de permisos | ✅ |
| Agregar y quitar favoritos | ✅ |
| Publicar reseña y ver el promedio | ✅ |
| Crear pedido desde el checkout | ✅ |
| Pedido pasa a “enviado” y descuenta stock (8 → 7) | ✅ |
| Pedido cancelado repone stock (7 → 8) | ✅ |
| Cliente cancela su pedido pendiente | ✅ |
| Cupón `BIENVENIDO10` aplicado ($80.000 → $72.000) | ✅ |
| Moderar (borrar) una reseña desde el admin | ✅ |
| Pestaña Clientes lista usuarios | ✅ |
| Pestaña Resumen con gráficos y KPIs | ✅ |
| Función de email responde (`not-configured` sin clave) | ✅ |
| Exportación CSV de catálogo y pedidos | ✅ |

### Estado final de la base
- 40 productos
- 0 pedidos / $0 ventas
- 0 reseñas
- 1 cliente (la cuenta admin)
- 1 cupón (`BIENVENIDO10`)
- Stock del producto de prueba restaurado a 8

---

## 8. Pendientes y próximos pasos

### Inmediato / opcional
- [ ] **Configurar el email real** con Resend (`RESEND_API_KEY` en Vercel). Es lo único que falta para que el recibo llegue por correo.
- [ ] Probar el email con una compra real una vez configurada la clave.

### Recomendado para la entrega
- [ ] **Tests automáticos** (Vitest para servicios/componentes y Playwright para el flujo de compra).
- [ ] **Guía de uso** para el cliente final (cómo comprar, cómo usar cupones, cómo cancelar).
- [ ] Capturas de pantalla para la documentación.

---

## 9. Sugerencias para seguir mejorando

### Rápidas (1–2 horas)
- **Cupones con vencimiento y límite de usos** (`fechaFin`, `usosMaximos`, `usos`).
- **Reenviar recibo** desde “Mis pedidos”.
- **Borrar pedidos** desde el admin (hoy solo se pueden cancelar).
- **Aviso de stock bajo** en el panel (por ejemplo, menos de 3 unidades).
- **Ordenar el catálogo** por novedad o precio ascendente/descendente ya existe; sumar “mejor puntuados”.

### Medianas
- **Direcciones guardadas** en el perfil para completar el checkout más rápido.
- **Reseñas con “compra verificada”** (marcar si el usuario compró el producto).
- **Paginación / “ver más” en reseñas** de productos con muchas opiniones.
- **Panel de pedidos con historial de estados** (línea de tiempo).
- **Notificaciones por email** cuando el pedido cambia de estado.
- **SEO**: `sitemap.xml`, datos estructurados de producto y metadatos por producto.

### Más grandes
- **Pasarela de pago real** (Mercado Pago / Stripe) en lugar de “pago coordinado”.
- **App Check** y límites de escritura para reforzar la seguridad.
- **Analytics** (Vercel Analytics o Google Analytics) para medir visitas y conversión.
- **PWA** para que la tienda se pueda instalar en el celular.
- **Panel de devoluciones** y gestión de reembolsos.

---

## 10. Comandos útiles

```bash
npm install       # instalar dependencias
npm run dev       # entorno de desarrollo (http://localhost:5173)
npm run lint      # revisar errores de código
npm run build     # build de producción en dist/
npm run preview   # probar el build localmente
```

### Deploy
No hace falta hacer nada especial: al hacer `git push` a `main`, Vercel despliega solo.

```bash
git add .
git commit -m "Descripción del cambio"
git push origin main
```

---

## 11. Problemas conocidos y soluciones

| Problema | Causa | Solución |
|---|---|---|
| Aparece la pantalla de configuración | Faltan variables de entorno | Crear `.env.local` y reiniciar `npm run dev` |
| `permission-denied` en Cupones, Clientes o al cancelar | Reglas viejas publicadas | Volver a publicar `firestore.rules` |
| No llega el recibo por email | Falta `RESEND_API_KEY` o dominio sin verificar | Configurar la clave en Vercel y verificar el dominio en Resend |
| El catálogo está vacío | No se importaron los productos | Entrar a `/admin` e importar el catálogo inicial |
| 404 al refrescar una ruta | Falta el rewrite SPA | Revisar `vercel.json` |
| `auth/invalid-api-key` | Credenciales incorrectas | Revisar las `VITE_FIREBASE_*` |

---

## 12. Seguridad

- **Nunca** subir `.env.local`, claves de Resend ni contraseñas al repositorio.
- El rol de administrador se cambia **solo** desde Firestore (`usuarios/{uid}.rol = "admin"`).
- Las reglas de Firestore son la última barrera: cualquier colección nueva necesita sus propias reglas.
- Si se sospecha que una clave se filtró, rotarla en Resend/Vercel y volver a desplegar.

---

## 13. Historial reciente de commits

| Commit | Cambio |
|---|---|
| `a5b7605` | Cupones, cancelación de pedidos, stock, gráficos, clientes y moderación de reseñas |
| `f9d29a9` | Oculta el contador de opiniones cuando no hay reseñas |
| `65d1d26` | Pedidos, favoritos, reseñas y panel admin ampliado |
| `3d27ff1` | Catálogo ampliado a 40 productos con nuevas categorías e imágenes |
| `c080c6d` | Documentación del repositorio y deploy automático |

---

## 14. Cómo retomar en 5 pasos

1. `git pull` (o clonar el repo si es otra PC).
2. `npm install`.
3. Crear `.env.local` con las seis variables de Firebase.
4. `npm run dev` y verificar que el catálogo y el login funcionen.
5. Elegir el próximo punto de la sección 8 u 9 y avisar por dónde seguir.

> Documentación técnica completa del proyecto: [`README.md`](./README.md)
