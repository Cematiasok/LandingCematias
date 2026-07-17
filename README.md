# 🖥️ [hvmd.dev] - Matías Herrada / Portfolio & B2B Solutions

```text
    __                 _ _                  _              
   / /  __ _ _ __   __| (_)_ __   __ _   __| | _____   __  
  / /  / _` | '_ \ / _` | | '_ \ / _` | / _` |/ _ \ \ / /  
 / /__| (_| | | | | (_| | | | | | (_| || (_| |  __/\ V /   
 \____/\__,_|_| |_|\__,_|_|_| |_|\__, | \__,_|\___| \_/    
                                 |___/                     
 🚀 [AI-Ready Systems Engineering & Custom Software]
```

[![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

Este repositorio contiene mi landing page y portfolio personal. Está diseñado bajo una **estética retro-futurista de consola CRT** que prioriza el rendimiento extremo, la interactividad de bajo nivel y la arquitectura limpia.

---

## ⚡ Características Clave

* **Efecto de Pantalla CRT**: Resplandor dinámico de fósforo (`.crt-glow`) y simulación de scanlines en textos (`.crt-text`).
* **Navegación con Scroll Snapping**: Desplazamiento fluido y estructurado a pantalla completa para facilitar la lectura.
* **Consola de Servicios Interactiva (`~/servicios`)**: Un panel dinámico en tiempo real que detalla nuestras verticales de desarrollo (SaaS, Sistemas a medida y Landings) inyectando datos y simulando la respuesta del sistema directamente en una terminal interactiva.
* **Maintree CMMS Showcase**: Sección con video loop de demostración de un sistema inteligente de optimización industrial asistido por agentes IA.
* **Integración con GitHub**: Consumo dinámico de repositorios destacados como `maintree-core` y `hvmd-ai-agents`.

---

## 🛠️ Stack Tecnológico

* **Frontend**: [Astro](https://astro.build) (generación de sitios ultra veloces) & [Tailwind CSS v4](https://tailwindcss.com) (estilos basados en variables CSS nativas).
* **Fuentes**: `VT323` (para estética pixel terminal) y `Space Mono` (para textos técnicos legibles) vía Google Fonts.
* **Interactividad**: JavaScript Vanilla (cero dependencias externas pesadas para un rendimiento impecable).

---

## 🚀 Instalación y Desarrollo Local

Para ejecutar este proyecto en tu máquina local, necesitás tener [Node.js](https://nodejs.org) y [pnpm](https://pnpm.io) instalados.

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/landing.git
   cd landing
   ```

2. **Instalar dependencias**:
   ```bash
   pnpm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   pnpm dev
   ```
   El sitio estará disponible en [http://localhost:4321](http://localhost:4321).

4. **Compilar para producción**:
   ```bash
   pnpm build
   ```

---

## 📂 Estructura del Proyecto

```text
/
├── public/              # Recursos estáticos (videos, imágenes, favicon)
├── src/
│   ├── pages/
│   │   └── index.astro  # Página de inicio principal y lógica del portfolio
│   └── styles/
│       └── global.css   # Estilos globales y tokens del tema CRT
├── package.json
└── astro.config.mjs
```

---

## 📞 Conexión

```bash
$ connect --now
```
* **Sitio Web**: [hvmd.dev](https://hvmd.dev)
* **Email**: [hola@hvmd.dev](mailto:hola@hvmd.dev)
