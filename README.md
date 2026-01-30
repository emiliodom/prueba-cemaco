# Cemaco UI

Interfaz React + Vite para la experiencia de Cemaco. Incluye navegación principal con tabs, wrappers de producto con carrusel y un footer con múltiples secciones. El contenido se gestiona con archivos de configuración y datos tipados para mantener consistencia y mantenibilidad.

## Stack tecnológico

- React + TypeScript
- Vite
- SCSS (co-localizado con los componentes)
- Embla (carrusel)
- React Icons (íconos sociales)

## Estructura del proyecto

- [src/components](src/components): Componentes de funcionalidades (MainNav, ProductWrapper, Footer) con subcomponentes internos.
- [src/components/ui](src/components/ui): Primitivos reutilizables como `Button`.
- [src/data](src/data): Configuraciones y datos (por ejemplo, navegación principal).
- [src/assets](src/assets): Imágenes y SVGs usados en la UI.

## Funcionalidades principales

- **Navegación principal:** Tabs, mega menú, sugerencias de búsqueda y badges.
- **Wrappers de producto:** Imagen hero + carrusel Embla de productos.
- **Footer:** Cards de beneficios, strip de contacto, columnas/accordions, certificaciones, newsletter y barra de políticas/redes.

## Convenciones de estilos

- SCSS por componente, co-localizado con cada UI.
- Convención de clases estilo BEM para claridad.
- Layout en el SCSS del componente padre y estilos visuales en el SCSS del subcomponente.

## UI basada en datos

- Navegación desde [src/data/mainNavConfig.ts](src/data/mainNavConfig.ts).
- Productos desde [src/components/ProductWrapper/data.ts](src/components/ProductWrapper/data.ts).

## Buenas prácticas aplicadas

- **Estilos co-localizados** para cambios aislados.
- **Primitivos reutilizables** (por ejemplo, `Button`) para consistencia.
- **Diseño responsive** con breakpoints claros para desktop/tablet/mobile.
- **Accesibilidad básica** (botones con etiquetas y `aria-*` cuando aplica).

## Ejecutar

- `npm run dev`
- `npm run build`
- `npm run preview`
