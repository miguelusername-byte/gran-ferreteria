# Gran Ferretería Brasería — Carta Digital

## Estructura del proyecto

```
gran-ferreteria/
├── index.html          ← La página principal (no tocar salvo que te indiquen)
├── carta.json          ← AQUÍ se editan precios, platos y vinos
├── css/
│   └── carta.css       ← Estilos y colores
├── js/
│   └── carta.js        ← Lógica (no tocar)
└── img/
    ├── logo/
    │   └── logo.png    ← Pon aquí el logo del restaurante
    ├── platos/         ← Pon aquí las fotos de los platos
    └── hero.jpg        ← Foto de fondo del hero (brasa, parrilla, etc.)
```

---

## Cómo editar la carta (carta.json)

### Cambiar el precio de un plato
Busca el plato por nombre y cambia el valor de `"precio"`:
```json
{ "nombre": "Pulpo a la parrilla", "precio": 24.00, ... }
```

### Añadir un plato nuevo
Copia y pega este bloque dentro del array `"platos"` de la sección que corresponda:
```json
{
  "id": "e99",
  "nombre": "Nombre del plato",
  "precio": 12.00,
  "descripcion": "Descripción opcional",
  "imagen": "nombre-del-archivo.jpg",
  "tags": [],
  "destacado": false
}
```
**Tags disponibles:** `"vegetariano"`, `"vegano"`
**Destacado:** `true` añade la estrella ⭐ de recomendado

### Eliminar un plato
Borra el bloque completo `{ ... }` del plato.

### Añadir foto a un plato
1. Pon la foto en `img/platos/` (JPG o WEBP, 800×600 px mínimo)
2. En `carta.json`, añade el nombre del archivo:
```json
"imagen": "pulpo-parrilla.jpg"
```

---

## Cómo añadir imágenes

| Imagen       | Carpeta         | Nombre sugerido  | Tamaño recomendado |
|--------------|-----------------|------------------|--------------------|
| Logo         | `img/logo/`     | `logo.png`       | 300×300 px         |
| Hero (fondo) | `img/`          | `hero.jpg`       | 1920×1080 px       |
| Platos       | `img/platos/`   | `nombre-plato.jpg` | 800×600 px       |

Para activar el hero con imagen, en `css/carta.css` busca:
```css
/* Cuando tengas la imagen: background-image: url('../img/hero.jpg'); */
```
Y descomenta esa línea.

Para activar el logo real, en `index.html` busca:
```html
<!-- Reemplaza con: <img src="img/logo/logo.png" ... /> -->
```
Y descomenta esa línea.

---

## Descuento Camino de Santiago

En `carta.json`:
```json
"camino_santiago": {
  "activo": true,
  "descuento_porcentaje": 10,
  "descripcion": "..."
}
```
Cambia `"activo"` a `false` para ocultar el banner.

---

## Ver la carta en local

Necesitas un servidor local (por el fetch de carta.json).
Con VS Code: instala la extensión **Live Server** y pulsa "Go Live".
O desde terminal:
```bash
cd gran-ferreteria
npx serve .
```

## Comandos útiles con Claude Code

Dentro de VS Code con Claude Code activo puedes decir cosas como:
- *"Cambia el precio del bacalao en tempura a 18€"*
- *"Añade un plato nuevo en pescados: lubina a la sal, 21€"*
- *"Marca el tiramisú como destacado"*
- *"Añade un vino tinto nuevo: Marqués de Riscal, botella 14€, copa 1,60€"*
