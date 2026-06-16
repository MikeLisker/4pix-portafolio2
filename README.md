# 4PIX Portfolio - React App

Portafolio profesional de diseño convertido de HTML puro a una aplicación React moderna.

## 🎨 Features

- **Responsive Design**: Adapta perfectamente a desktop, tablet y móvil
- **Galería Interactiva**: Sistema de filtros para proyectos (Logos, Ilustraciones, Web)
- **Formulario de Contacto**: Validación en tiempo real y feedback visual
- **Cursor Personalizado**: Efecto de cursor interactivo suave
- **Animaciones**: Transiciones fluidas y efectos parallax
- **Dark Mode**: Interfaz oscura profesional (Color scheme #0B0B0D - #D7FF3E)

## 🚀 Tecnologías

- **React 18.2** - Framework UI
- **Vite 5** - Build tool y dev server
- **CSS Moderno** - Animations, Grid, Flexbox
- **JavaScript ES6+** - Hooks (useState, useEffect, useRef)

## 📁 Estructura del Proyecto

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Componente principal
├── index.css             # Estilos globales
└── components/
    ├── Navbar.jsx        # Navegación fija
    ├── Hero.jsx          # Sección hero con parallax
    ├── Gallery.jsx       # Galería con filtros
    ├── Services.jsx      # Servicios ofrecidos
    ├── Pricing.jsx       # Planes de precios
    ├── Testimonials.jsx  # Testimonios de clientes
    ├── Contact.jsx       # Formulario de contacto
    ├── Footer.jsx        # Pie de página
    └── CursorDot.jsx     # Cursor personalizado
```

## ⚙️ Instalación & Uso

### Instalar dependencias
```bash
npm install
```

### Ejecutar en desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build para producción
```bash
npm run build
```

### Preview de build
```bash
npm run preview
```

## 🎯 Componentes Principales

### Navbar
- Navegación fija con enlaces internos
- Menú hamburguesa responsivo para móvil
- Botón CTA destacado

### Hero
- Efecto parallax en elementos decorativos
- Animaciones de entrada progresivas
- Grid adaptable

### Gallery
- Bento grid con 6 proyectos
- Filtros por categoría (Todos, Logos, Ilustraciones, Web)
- Hover effects con transiciones suaves

### Formulario de Contacto
- Validación de campos (nombre, email, mensaje)
- Estado de éxito post-envío
- Reset automático después de 3 segundos

## 🎨 Paleta de Colores

- **Background**: `#0B0B0D` (Casi negro)
- **Texto Principal**: `#F5F3EE` (Blanco cálido)
- **Texto Secundario**: `#9A9AA2` (Gris)
- **Accent**: `#D7FF3E` (Amarillo fluorescente)
- **Bordes**: `#1E1E22` (Gris oscuro)

## 📱 Responsive Breakpoints

- **Mobile**: < 900px
- **Tablet**: 901px - 1180px
- **Desktop**: > 1180px

## ✨ Cambios vs Versión HTML

✅ Convertido completamente a componentes React reutilizables
✅ State management con hooks (useState, useEffect, useRef)
✅ Mejor rendimiento con Vite
✅ Hot Module Replacement (HMR) en desarrollo
✅ Bundle optimizado para producción
✅ Mantiene 100% de la estética y funcionamiento original

## 📝 Notas

- El cursor personalizado requiere navegador con `pointer:fine`
- Respeta `prefers-reduced-motion` para accesibilidad
- Los links de galería apuntan a `example.com` (cambiar según necesidad)
- Email de contacto: `contacto@4pix.studio`

## 🔄 Deploy

Puedes deployar la app en:
- **Vercel**: `vercel` (recomendado para Vite)
- **Netlify**: Conectar repo y seleccionar build: `npm run build`
- **GitHub Pages**: Configurar con `gh-pages`

---

Hecho con ❤️ y React ⚛️
