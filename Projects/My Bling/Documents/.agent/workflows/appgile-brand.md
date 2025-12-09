---
description: Cómo crear nuevas páginas o aplicaciones con el estilo Appgile brand
---

# Appgile Brand Workflow

Este workflow aplica el branding corporativo de Appgile a cualquier nuevo proyecto web.

## Pasos

1. **Copiar template base**
   - Usa `plugins/appgile-brand/assets/document-template.html` como punto de partida
   - O copia `plugins/appgile-brand/assets/appgile-styles.css` a tu proyecto

2. **Incluir Google Fonts (Inter)**
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
   ```

3. **Aplicar colores de marca**
   - Purple Primary: `#7445AD`
   - Purple Dark: `#5A3699`
   - Gray Dark: `#3B424A`
   - Gray Light (fondo): `#F7F7F7`
   - White (cards): `#FFFFFF`

4. **Estructura de página**
   - Header: Gradiente púrpura con logo blanco
   - Body: Fondo gris claro (#F7F7F7)
   - Cards: Blancas con sombras
   - Footer: Gris oscuro con logo blanco

5. **Usar Heroicons**
   - Todos los iconos deben ser de https://heroicons.com/
   - Usar `stroke-width="1.5"` o `2`

6. **Incluir tagline**
   - Añadir "Developing Future" en el footer
