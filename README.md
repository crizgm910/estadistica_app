# Estadística App

Una aplicación web interactiva y profesional diseñada para realizar análisis estadísticos, cálculos de probabilidad, operaciones con conjuntos y combinatoria.

## Características

- **Análisis Descriptivo:** Cálculo de media, mediana, moda, rango, mínimo y máximo.
- **Tablas de Frecuencia:** Generación automática de fi, fr, Fi y Fr.
- **Gráficas Interactivas:** Histogramas, Polígonos de frecuencia, Ojivas y Diagramas de Pareto usando Chart.js.
- **Conjuntos:** Unión, Intersección y Diferencia entre conjuntos de datos.
- **Probabilidad:** Cálculos de probabilidad básica y regla multiplicativa con explicaciones.
- **Combinatoria:** Permutaciones y combinaciones con factoriales.
- **Diseño Moderno:** Interfaz oscura elegante, responsive y optimizada para la experiencia de usuario.

## Requisitos Técnicos

- HTML5 / CSS3 (Vanilla)
- JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) (vía CDN)
- Google Fonts (Inter & Montserrat)

## Instalación y Despliegue

Este proyecto es una aplicación estática (Frontend solamente), por lo que no requiere servidor de backend.

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/estadistica-app.git
   ```
2. Abre el archivo `index.html` en cualquier navegador moderno.

### Despliegue en GitHub Pages

1. Sube los archivos a un repositorio de GitHub.
2. Ve a **Settings > Pages**.
3. Selecciona la rama `main` y la carpeta `/` (root).
4. Guarda los cambios y tu aplicación estará disponible en `https://tu-usuario.github.io/estadistica-app/`.

## Estructura del Proyecto

```text
estadistica-app/
│
├── index.html        # Estructura principal
├── README.md         # Documentación
│
├── css/
│   └── styles.css    # Estilos y diseño profesional
│
├── js/
│   ├── main.js           # Controlador principal y eventos
│   ├── estadistica.js    # Lógica de medidas de tendencia central
│   ├── frecuencias.js    # Lógica de tablas de frecuencia
│   ├── graficas.js       # Integración con Chart.js
│   ├── probabilidad.js   # Lógica de probabilidad y diagramas
│   ├── conjuntos.js      # Operaciones de conjuntos
│   └── combinatoria.js   # Permutaciones y combinaciones
│
└── assets/           # Recursos estáticos
```

## Créditos

Desarrollado como una herramienta educativa profesional.
