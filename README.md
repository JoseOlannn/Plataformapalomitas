# 🍿 Proyecto "Palomitas Premium" (Prueba Redux y React)

Este proyecto es una aplicación de comercio electrónico (e-commerce) simulada para la venta de palomitas gourmet. El objetivo principal de este proyecto es demostrar el dominio de **React**, el manejo avanzado del estado global con **Redux Toolkit**, y la integración de librerías modernas para crear una interfaz rica y dinámica.

## 🚀 Tecnologías Utilizadas

- **React 19:** Biblioteca principal para la construcción de interfaces de usuario.
- **Vite:** Empaquetador web (bundler) súper rápido utilizado para el entorno de desarrollo y la compilación de producción.
- **Redux Toolkit:** Herramienta oficial y recomendada para el manejo de estado global con Redux.
- **React Flow (`@xyflow/react`):** Librería para crear diagramas interactivos basados en nodos.
- **React Toastify:** Para mostrar notificaciones (toasts) elegantes y no bloqueantes.
- **Lucide React:** Colección de iconos vectoriales limpios y modernos.
- **CSS Vanilla (Módulos de CSS / Variables):** Utilizando una metodología moderna con variables CSS para el tema y un diseño de cristalografía (glassmorphism).

---

## 🏗️ Arquitectura del Proyecto

El código está estructurado en una arquitectura orientada a características (Feature-based architecture), lo que lo hace muy modular y escalable.

```text
src/
├── app/
│   └── store.jsx            # Configuración principal de Redux Store y middleware personalizado
├── components/
│   ├── checkout/            # Componentes relacionados al flujo de pago
│   │   └── CheckoutModal.jsx
│   ├── layout/              # Estructura principal de la aplicación
│   │   └── AppShell.jsx
│   └── shared/              # Componentes genéricos y reutilizables
│       └── SearchBar.jsx
├── features/
│   ├── cart/                # Lógica y componentes del carrito de compras
│   │   ├── Cart.jsx
│   │   └── cartSlice.jsx
│   └── inventory/           # Lógica y componentes del inventario de productos
│       ├── InventoryFlow.jsx
│       ├── PopcornList.jsx
│       └── inventorySlice.jsx
├── index.css                # Estilos globales, variables CSS y utilidades
├── main.jsx                 # Punto de entrada de la aplicación
└── App.jsx                  # Contenedor raíz que provee el store y las notificaciones
```

---

## ⚙️ ¿Cómo Trabaja el Código? Explicación Detallada

### 1. Manejo del Estado Global (Redux Toolkit)

La aplicación tiene dos "rebanadas" (slices) principales de estado: `inventory` y `cart`.

#### `app/store.jsx`
Es el cerebro del estado. Se configura utilizando `configureStore`. Además, incluye un **middleware personalizado** (`loggerMiddleware`) que intercepta cada acción despachada, imprimiendo en la consola del navegador información detallada sobre la acción y cómo quedó el estado después de aplicarla. Esto es extremadamente útil para el debugging.

#### `features/inventory/inventorySlice.jsx`
Controla el estado de los productos (las palomitas).
- **Estado Inicial:** Un arreglo vacío de `items`, un `status` (`idle`, `loading`, `succeeded`, `failed`) y un posible `error`.
- **Thunks Simulados:** Implementa una función `fetchInventory` que simula una petición a una API (con un retraso de 1 segundo). Despacha acciones de "inicio de carga" y luego "carga exitosa" inyectando la lista estática de palomitas.

#### `features/cart/cartSlice.jsx`
Controla la lógica de la "cubeta" de palomitas (carrito).
- **Lógica Compleja:** No solo guarda qué items hay, sino que maneja la cantidad (`quantity`) de cada uno, el precio total acumulado (`totalPrice`) y la cantidad total de productos (`totalQuantity`).
- **Reducers:** Incluye lógica robusta para `addToCart` (si ya existe, suma cantidad), `removeFromCart`, `updateQuantity` (recalcula totales matemáticamente cuando se presiona `+` o `-`), y `clearCart` (vacía el carrito).

### 2. Flujo de Datos y UI (Componentes de React)

La aplicación sigue el patrón de "elevar el estado" (lifting state up) y separa responsabilidades.

#### `components/layout/AppShell.jsx`
Es el esqueleto de la aplicación.
- Aquí se aloja el estado de la **búsqueda** (`searchQuery`). Este estado es compartido hacia abajo: se envía a la `SearchBar` (para que el usuario escriba) y a la `PopcornList` (para que filtre los productos mostrados).
- Controla si el modal de pago (CheckoutModal) está abierto o cerrado.

#### `features/inventory/PopcornList.jsx`
- Utiliza el hook `useEffect` para detectar si el inventario aún no se ha cargado (`status === 'idle'`). Si es así, despacha la acción asíncrona `fetchInventory` para traer los datos.
- Utiliza el hook `useMemo` para memorizar la lista filtrada de palomitas. Esto significa que la aplicación solo recalcula el filtro si el `searchQuery` o el inventario cambian, optimizando el rendimiento.
- Al hacer clic en "Añadir al Carrito", despacha la acción de Redux y muestra un "Toast" de confirmación.

#### `features/cart/Cart.jsx`
- Escucha activamente el estado de Redux (`useSelector`) para mostrar los ítems de la cubeta.
- Calcula impuestos fijos del 8% sobre el subtotal y renderiza botones funcionales para sumar o restar cantidades, los cuales despachan directamente las acciones correspondientes a Redux.

#### `components/checkout/CheckoutModal.jsx`
- A diferencia de Redux, este componente maneja un estado local muy específico de la UI usando `useState` para su formulario de datos (`formData`), su estado de carga al procesar pago (`isSubmitting`) y si fue exitoso (`isSuccess`).
- Simula una transacción: muestra un botón de carga por 1.5 segundos, luego muestra una interfaz animada y triunfal ("¡Tus palomitas están en camino!"), vacía el carrito en Redux (`clearCart`) y se cierra automáticamente.

#### `features/inventory/InventoryFlow.jsx` (Mapa Interactivo)
- Hace uso avanzado de la librería **React Flow**.
- Toma el inventario desde Redux y, utilizando `useMemo` para no recalcular innecesariamente, genera matemáticamente coordenadas (`x`, `y`) para colocar los diferentes sabores de palomitas en un lienzo como "nodos".
- Conecta cada nodo a un nodo central ("Palomitas Premium") creando un mapa interactivo visualmente atractivo donde el usuario puede arrastrar y explorar los sabores.

### 3. Diseño y Estética UI/UX
Se ha puesto un enfoque profundo en crear una interfaz moderna (`index.css` y estilos en línea):
- **Glassmorphism:** Uso de fondos translúcidos con desenfoque (`backdrop-filter: blur`) en tarjetas y el contenedor del carrito.
- **Variables CSS:** Uso intensivo de paletas de colores centralizadas (`--primary`, `--background`, `--surface`) permitiendo consistencia.
- **Micro-interacciones:** Los botones, las tarjetas de palomitas y los modales tienen transiciones suaves y efectos al pasar el ratón (hover transform) para que la página se sienta "viva".
- **Responsive Design:** Utiliza `CSS Grid` (para la lista de productos) y `Flexbox` (layout general) para asegurar que la app se adapte perfectamente al tamaño de pantalla.

---

## 🏃‍♂️ Cómo Ejecutar el Proyecto

1. Asegúrate de tener **Node.js** instalado.
2. Abre una terminal en la raíz de la carpeta del proyecto (`Prueba_redux_react`).
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre en tu navegador la URL que indique la terminal (por defecto `http://localhost:5173/`).
