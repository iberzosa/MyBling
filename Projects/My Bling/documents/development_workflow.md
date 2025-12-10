# My Bling - Development Workflow

Una guía clara de los pasos principales para construir la aplicación, organizada en fases/workspaces distintos.

---

## Visión General del Flujo

```mermaid
graph LR
    A[1. Product Requirements] --> B[2. Data Modeling]
    B --> C[3. Frontend Design]
    C --> D[4. Implementation]
    D --> E[5. Data Import & Testing]
```

---

## 📁 Estructura del Proyecto

```
MyBling/
├── data/
│   ├── data_export/
│   │   ├── Holdings.csv
│   │   └── Investment/
│   ├── holdings_template.xlsx
│   └── package.json
├── documents/
│   ├── data_model.md
│   ├── development_workflow.md
│   ├── holdings_er_diagram.png
│   ├── my_bling_vision-mission.md
│   └── product_requirements_document.md
├── plugins/
│   ├── appgile-brand/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   ├── references/
│   │   └── skills/
│   ├── appgile-brand-dark/
│   │   ├── README.md
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── skills/
│   └── frontend-design/
│       ├── README.md
│       └── skills/
└── portfolio-manager/
    ├── index.html
    ├── css/
    │   └── styles.css
    └── js/
        ├── app.js
        ├── charts.js
        ├── data.js
        └── enums.js
```

---

## 1️⃣ WORKSPACE: Product Requirements

> **Objetivo**: Definir QUÉ construir y POR QUÉ

### 📥 Input

| Archivo | Descripción |
| ------- | ----------- |
| [my_bling_vision-mission.md](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/documents/my_bling_vision-mission.md) | Prompt template con contexto del producto, usuarios, problemas y requisitos técnicos |

### 📋 Tareas

1. Definir visión y objetivos del producto
2. Identificar usuario objetivo y pain points
3. Establecer requisitos funcionales (MVP)
4. Definir métricas de éxito
5. Planificar fases de implementación

### 📤 Output

| Archivo | Descripción |
| ------- | ----------- |
| [product_requirements_document.md](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/documents/product_requirements_document.md) | PRD completo con visión, user stories, requisitos técnicos y plan de implementación |

---

## 2️⃣ WORKSPACE: Data Modeling

> **Objetivo**: Diseñar la estructura de datos que soportará la aplicación

### 📥 Input

| Archivo | Descripción |
| ------- | ----------- |
| [holdings_template.xlsx](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/data/holdings_template.xlsx) | Plantilla Excel con estructura de datos existente |
| `product_requirements_document.md` | Requisitos funcionales que informan el diseño de datos |

### 📋 Tareas

1. Identificar entidades principales (Holdings, Positions, Transactions)
2. Definir campos, tipos y validaciones para cada entidad
3. Establecer relaciones (FK) entre entidades
4. Diseñar enumerados jerárquicos (Level → Class → Type)
5. Crear modelo ER gráfico
6. Definir estructura de SQL sugerida
7. **Añadir entidades para histórico** (Valuations, Portfolio Snapshots)

### 📤 Output

| Archivo | Descripción |
| ------- | ----------- |
| [data_model.md](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/documents/data_model.md) | Diccionario de datos completo, modelo ER, estructura SQL |
| [holdings_er_diagram.png](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/documents/holdings_er_diagram.png) | Diagrama visual de entidades |

---

## 3️⃣ WORKSPACE: Frontend Design

> **Objetivo**: Definir el diseño visual y componentes UI

### 📥 Input

| Archivo | Descripción |
| ------- | ----------- |
| `product_requirements_document.md` | Sección de UX/UI requirements |
| `data_model.md` | Entidades a visualizar en la UI |
| [appgile-brand/](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/plugins/appgile-brand) | Plugin de marca Appgile (light theme) |
| [appgile-brand-dark/](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/plugins/appgile-brand-dark) | Plugin de marca Appgile (dark theme) |

### 📋 Tareas

1. Definir sistema de diseño (colores, tipografía, espaciado)
2. Crear variables CSS base
3. Diseñar layout principal (sidebar + content)
4. Diseñar componentes:
   - Stat cards para KPIs
   - Tablas de datos
   - Formularios CRUD
   - Modales
   - Charts (Chart.js)
5. Implementar theme toggle (light/dark)

### 📤 Output

| Archivo | Descripción |
| ------- | ----------- |
| [styles.css](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/css/styles.css) | Estilos completos con variables CSS, componentes y dark mode |
| [plugins/](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/plugins) | Componentes CSS reutilizables |

---

## 4️⃣ WORKSPACE: Implementation

> **Objetivo**: Construir la aplicación funcional

### 📥 Input

| Archivo | Descripción |
| ------- | ----------- |
| `data_model.md` | Estructura de datos a implementar |
| `styles.css` | Diseño visual a aplicar |
| `product_requirements_document.md` | Features a implementar |

### 📋 Tareas

1. Crear estructura de archivos del proyecto
2. Implementar enumerados (`enums.js`)
3. Crear datos de ejemplo (`data.js`)
4. Implementar lógica de aplicación (`app.js`):
   - State management con localStorage
   - Navegación entre vistas
   - CRUD operations para cada entidad
   - Cálculos de dashboard
5. Implementar visualizaciones (`charts.js`)
6. Crear HTML con todas las vistas y modales (`index.html`)

### 📤 Output

| Archivo | Descripción |
| ------- | ----------- |
| [portfolio-manager/](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager) | Proyecto completo funcional |
| ├── [index.html](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/index.html) | HTML principal |
| ├── [css/styles.css](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/css/styles.css) | Estilos |
| └── js/ | Lógica de la aplicación |
|     ├── [app.js](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/js/app.js) | Lógica principal |
|     ├── [data.js](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/js/data.js) | Datos |
|     ├── [charts.js](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/js/charts.js) | Visualizaciones |
|     └── [enums.js](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/js/enums.js) | Enumerados |

---

## 5️⃣ WORKSPACE: Data Import & Testing

> **Objetivo**: Importar datos reales y verificar funcionamiento

### 📥 Input

| Archivo | Descripción |
| ------- | ----------- |
| [data_export/](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/data/data_export) | CSVs exportados con datos reales |
| ├── `Holdings.csv` | Lista de holdings |
| ├── `*/Transactions.csv` | Transacciones por holding/position |
| └── `*/*.csv` | Positions por holding |
| `data_model.md` | Estructura de destino |

### 📋 Tareas

1. Parsear `Holdings.csv` → `HOLDINGS_DATA`
2. Parsear CSVs de posiciones → `POSITIONS_DATA`
3. Parsear CSVs de transacciones → `*_TRANSACTIONS_DATA`
4. Generar valuaciones desde datos CSV → `VALUATIONS_DATA`
5. Calcular snapshots agregados → `PORTFOLIO_SNAPSHOTS_DATA`
6. Verificar que los datos siguen exactamente el Data Model
7. Probar la aplicación en navegador
8. Validar charts y CRUD operations

### 📤 Output

| Archivo | Descripción |
| ------- | ----------- |
| [data.js](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/portfolio-manager/js/data.js) | Datos reales importados del CSV, alineados con data_model.md |
| Aplicación funcional | App lista para uso con datos reales |

---

## 📊 Resumen de Artifacts por Fase

| Fase | Inputs | Outputs |
| ---- | ------ | ------- |
| **1. PRD** | my_bling_vision-mission.md | product_requirements_document.md |
| **2. Data Model** | holdings_template.xlsx, PRD | data_model.md, holdings_er_diagram.png |
| **3. Frontend** | PRD, Data Model, plugins/ | styles.css, plugins/ |
| **4. Implementation** | Data Model, styles, PRD | portfolio-manager/ (full app) |
| **5. Data Import** | data_export/*.csv, Data Model | data.js (real data) |

---

## 🔄 Workflow Iterativo

El desarrollo siguió un proceso iterativo:

```
PRD → Data Model → Implementation → Testing → Feedback → Adjustments
         ↑                                              │
         └──────────────────────────────────────────────┘
```

Ejemplos de iteraciones:

- Se añadió `Valuations` y `Portfolio Snapshots` al Data Model para soportar trend charts
- Se refinó `data.js` para alinearse exactamente con el Data Model
- Se iteró el theme (macOS dark → Appgile brand → light/dark toggle)
- Se crearon plugins separados para light (`appgile-brand`) y dark (`appgile-brand-dark`) themes
