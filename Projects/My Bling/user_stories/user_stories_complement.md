# My Bling - Historias de Usuario

**Documento**: Especificación de Historias de Usuario
**Producto**: My Bling - Personal Finance Management
**Versión**: 1.0
**Fecha**: 2025-12-08
**Autor**: Equipo de Producto

---

## Índice

1. [Introducción](#1-introducción)
2. [Personas de Usuario](#2-personas-de-usuario)
3. [Épicas del Producto](#3-épicas-del-producto)
4. [Historias de Usuario - MVP (Fase 1)](#4-historias-de-usuario---mvp-fase-1)
5. [Historias de Usuario - Fase 2](#5-historias-de-usuario---fase-2)
6. [Historias de Usuario - Fase 3 (Avanzado)](#6-historias-de-usuario---fase-3-avanzado)
7. [Historias de Usuario - Futuras Mejoras](#7-historias-de-usuario---futuras-mejoras)
8. [Requisitos No Funcionales](#8-requisitos-no-funcionales)
9. [Definición de Done](#9-definición-de-done)
10. [Priorización MoSCoW](#10-priorización-moscow)

---

## 1. Introducción

### 1.1 Propósito

Este documento define las historias de usuario para **My Bling**, una aplicación de gestión financiera personal diseñada para proporcionar una visión clara, simple y completa de la situación financiera de individuos particulares.

### 1.2 Visión del Producto

My Bling es una herramienta unificada de gestión financiera personal que elimina la fragmentación de información entre múltiples cuentas bancarias, inversiones y hojas de cálculo, proporcionando una "Single Source of Truth" sobre el patrimonio personal.

### 1.3 Objetivos de Negocio

- Reducir el tiempo dedicado al seguimiento financiero
- Proporcionar claridad sobre la situación financiera global
- Ofrecer una herramienta gratuita y sin anuncios invasivos
- Garantizar la privacidad y seguridad de los datos

---

## 2. Personas de Usuario

### 2.1 Persona Principal: "El Visionario Financiero"

| Atributo                       | Descripción                                                                                                                                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nombre**               | Carlos Martínez                                                                                                                                                                                                                                    |
| **Edad**                 | 35-55 años                                                                                                                                                                                                                                         |
| **Perfil**               | Profesional con múltiples productos financieros                                                                                                                                                                                                    |
| **Activos típicos**     | Cuentas bancarias, acciones, fondos de inversión, criptomonedas, inmuebles, planes de pensiones                                                                                                                                                    |
| **Pain Points**          | - Pierde tiempo accediendo a múltiples portales bancarios`<br>`- No tiene visión consolidada de su patrimonio`<br>`- Actualiza manualmente hojas de Excel propensas a errores`<br>`- Dificultad para trackear el rendimiento de inversiones |
| **Objetivos**            | - Ver su patrimonio neto en un vistazo`<br>`- Entender la diversificación de sus activos`<br>`- Seguir la evolución de su riqueza en el tiempo                                                                                                |
| **Competencia Técnica** | Media-Alta                                                                                                                                                                                                                                          |

### 2.2 Persona Secundaria: "El Planificador Prudente"

| Atributo                       | Descripción                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Nombre**               | María López                                                                                                                                                            |
| **Edad**                 | 28-40 años                                                                                                                                                              |
| **Perfil**               | Profesional comenzando a invertir                                                                                                                                        |
| **Activos típicos**     | Cuentas de ahorro, primeras inversiones, hipoteca                                                                                                                        |
| **Pain Points**          | - No sabe cuánto tiene exactamente`<br>`- Quiere empezar a invertir pero no sabe cuánto puede destinar`<br>`- Le cuesta distinguir entre ahorro líquido y activos |
| **Objetivos**            | - Tener claridad sobre su situación financiera`<br>`- Distinguir entre efectivo, inversiones y deudas`<br>`- Establecer objetivos de ahorro e inversión            |
| **Competencia Técnica** | Media                                                                                                                                                                    |

---

## 3. Épicas del Producto

| ID              | Épica                        | Descripción                                                                  | Fase   |
| --------------- | ----------------------------- | ----------------------------------------------------------------------------- | ------ |
| **EP-01** | Visión General del Portfolio | Dashboard con métricas clave, patrimonio neto, distribución de activos      | MVP    |
| **EP-02** | Gestión de Holdings          | CRUD completo para cuentas, inversiones, inmuebles, deudas                    | MVP    |
| **EP-03** | Gestión de Posiciones        | Gestión de activos específicos dentro de holdings (acciones, cryptos, etc.) | MVP    |
| **EP-04** | Transacciones                 | Registro de movimientos monetarios y operaciones                              | MVP    |
| **EP-05** | Valoraciones Históricas      | Seguimiento diario del valor de holdings y posiciones                         | Fase 2 |
| **EP-06** | Autenticación y Seguridad    | Login seguro, protección de datos                                            | MVP    |
| **EP-07** | Multi-Moneda                  | Soporte para múltiples divisas con conversión automática                   | Fase 2 |
| **EP-08** | Importación de Datos         | CSV import, conexión con APIs financieras                                    | Fase 2 |
| **EP-09** | Reporting y Analytics         | Informes detallados, análisis de rendimiento                                 | Fase 3 |
| **EP-10** | Presupuestos y Metas          | Establecimiento de objetivos financieros                                      | Fase 3 |
| **EP-11** | Notificaciones y Alertas      | Alertas de movimientos, vencimientos, cambios significativos                  | Fase 3 |
| **EP-12** | Experiencia Móvil            | PWA optimizada, diseño responsive                                            | MVP    |

---

## 4. Historias de Usuario - MVP (Fase 1)

### EP-01: Visión General del Portfolio

#### US-001: Dashboard Principal

```
Como usuario de My Bling,
Quiero ver un dashboard con mi situación financiera completa,
Para tener una visión rápida y clara de mi patrimonio en un solo vistazo.
```

**Criterios de Aceptación:**

- [ ] El dashboard muestra la fecha/hora de última actualización
- [ ] Se visualiza el Patrimonio Neto (Total Activos - Total Pasivos)
- [ ] Se muestra el Total de Activos (Inversiones + Efectivo)
- [ ] Se muestra el Total de Pasivos (Deudas)
- [ ] Se visualiza el número de Holdings activos
- [ ] Se visualiza el número de Posiciones activas
- [ ] Los valores se formatean según la moneda base del usuario
- [ ] El dashboard se carga en menos de 2 segundos

**Puntos de Historia:** 8
**Prioridad:** MUST HAVE

---

#### US-002: Gráfico de Distribución de Activos

```
Como usuario de My Bling,
Quiero ver un gráfico de tarta con la distribución de mis activos por categoría,
Para entender visualmente cómo está diversificado mi patrimonio.
```

**Criterios de Aceptación:**

- [ ] Gráfico de tarta (pie chart) interactivo
- [ ] Segmentación por Level (Investment, Cash, Debt)
- [ ] Colores distintivos por categoría
- [ ] Tooltip al hover mostrando valor absoluto y porcentaje
- [ ] Leyenda con nombres de categorías
- [ ] Opción para filtrar/ocultar categorías

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-003: Top Holdings

```
Como usuario de My Bling,
Quiero ver una lista de mis principales holdings ordenados por valor,
Para identificar rápidamente dónde tengo concentrado mi patrimonio.
```

**Criterios de Aceptación:**

- [ ] Lista de top 5 holdings por valor
- [ ] Muestra nombre, tipo, valor y porcentaje del total
- [ ] Indicador visual de la proporción (barra de progreso)
- [ ] Click para navegar al detalle del holding
- [ ] Ordenación por valor descendente

**Puntos de Historia:** 3
**Prioridad:** MUST HAVE

---

#### US-004: Gráfico de Tendencia del Portfolio

```
Como usuario de My Bling,
Quiero ver un gráfico de línea con la evolución de mi patrimonio neto en el tiempo,
Para visualizar cómo ha crecido (o decrecido) mi riqueza.
```

**Criterios de Aceptación:**

- [ ] Gráfico de línea temporal con datos históricos
- [ ] Selector de período (1M, 3M, 6M, 1Y, YTD, ALL)
- [ ] Línea de patrimonio neto
- [ ] Áreas sombreadas opcionales para activos vs pasivos
- [ ] Tooltip con valor exacto por fecha
- [ ] Indicador de variación respecto al período anterior

**Puntos de Historia:** 8
**Prioridad:** SHOULD HAVE

---

#### US-005: Transacciones Recientes

```
Como usuario de My Bling,
Quiero ver mis transacciones más recientes en el dashboard,
Para estar al día con la actividad de mi portfolio.
```

**Criterios de Aceptación:**

- [ ] Lista de las últimas 5-10 transacciones
- [ ] Muestra: fecha, tipo, importe, descripción
- [ ] Iconos por tipo de transacción (depósito, retiro, compra, venta)
- [ ] Color coding (verde para ingresos, rojo para gastos)
- [ ] Link "Ver todas" para navegar a transacciones completas

**Puntos de Historia:** 3
**Prioridad:** SHOULD HAVE

---

### EP-02: Gestión de Holdings

#### US-006: Lista de Holdings

```
Como usuario de My Bling,
Quiero ver una lista completa de todos mis holdings,
Para gestionar mis cuentas, inversiones e inmuebles en un solo lugar.
```

**Criterios de Aceptación:**

- [ ] Tabla de holdings con columnas: Nombre, Nivel, Clase, Tipo, Valor, Moneda
- [ ] Filtrado por Nivel (Investment, Cash, Debt)
- [ ] Búsqueda por nombre
- [ ] Ordenación por cualquier columna
- [ ] Badge indicador del número total de holdings
- [ ] Paginación si hay más de 20 holdings

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-007: Crear Nuevo Holding

```
Como usuario de My Bling,
Quiero poder crear un nuevo holding (cuenta, inversión, inmueble, deuda),
Para añadir nuevos activos o pasivos a mi portfolio.
```

**Criterios de Aceptación:**

- [ ] Formulario modal para nuevo holding
- [ ] Campos requeridos: Nombre, Nivel, Clase, Tipo, Moneda
- [ ] Campo opcional: Notas
- [ ] Selector jerárquico Level → Class → Type (dependiente)
- [ ] Validación de campos requeridos
- [ ] Mensaje de confirmación tras crear
- [ ] Holding aparece en la lista tras crear

**Campos del formulario:**

| Campo    | Tipo     | Requerido | Validación                         |
| -------- | -------- | --------- | ----------------------------------- |
| Name     | Text     | Sí       | Max 255 caracteres                  |
| Level    | Select   | Sí       | investment, cash, debt              |
| Class    | Select   | Sí       | Dependiente de Level                |
| Type     | Select   | Sí       | Dependiente de Class                |
| Currency | Select   | Sí       | Código ISO 4217 (EUR, USD, GBP...) |
| Notes    | Textarea | No        | Max 1000 caracteres                 |

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-008: Editar Holding

```
Como usuario de My Bling,
Quiero poder editar los datos de un holding existente,
Para mantener actualizada la información de mis activos y pasivos.
```

**Criterios de Aceptación:**

- [ ] Botón de edición en cada fila de la tabla
- [ ] Formulario pre-populado con datos actuales
- [ ] Mismas validaciones que al crear
- [ ] Mensaje de confirmación tras guardar
- [ ] Cambios reflejados inmediatamente en la lista

**Puntos de Historia:** 3
**Prioridad:** MUST HAVE

---

#### US-009: Eliminar Holding

```
Como usuario de My Bling,
Quiero poder eliminar un holding que ya no poseo,
Para mantener mi portfolio limpio y actualizado.
```

**Criterios de Aceptación:**

- [ ] Botón de eliminación en cada fila
- [ ] Diálogo de confirmación antes de eliminar
- [ ] Mensaje de advertencia si el holding tiene posiciones asociadas
- [ ] Eliminación en cascada opcional de posiciones/transacciones
- [ ] Mensaje de confirmación tras eliminar
- [ ] Holding desaparece de la lista

**Puntos de Historia:** 3
**Prioridad:** MUST HAVE

---

#### US-010: Ver Detalle de Holding

```
Como usuario de My Bling,
Quiero ver una página de detalle de un holding específico,
Para analizar en profundidad ese activo incluyendo sus posiciones y transacciones.
```

**Criterios de Aceptación:**

- [ ] Vista de detalle al hacer click en un holding
- [ ] Información completa del holding
- [ ] Lista de posiciones asociadas (si las tiene)
- [ ] Lista de transacciones del holding
- [ ] Gráfico de evolución del valor
- [ ] Botones de editar y eliminar

**Puntos de Historia:** 8
**Prioridad:** SHOULD HAVE

---

### EP-03: Gestión de Posiciones

#### US-011: Lista de Posiciones

```
Como usuario de My Bling,
Quiero ver una lista de todas mis posiciones (acciones, cryptos, etc.),
Para gestionar los activos específicos dentro de mis holdings de inversión.
```

**Criterios de Aceptación:**

- [ ] Tabla de posiciones con: Nombre, Ticker, Holding padre, Valor actual, P/L
- [ ] Filtrado por Holding asociado
- [ ] Búsqueda por nombre o ticker
- [ ] Ordenación por valor, P/L, nombre
- [ ] Indicador de ganancia/pérdida (color verde/rojo)
- [ ] Badge con número total de posiciones

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-012: Crear Nueva Posición

```
Como usuario de My Bling,
Quiero poder añadir una nueva posición a un holding de inversión,
Para trackear acciones, fondos, criptomonedas y otros activos.
```

**Criterios de Aceptación:**

- [ ] Formulario modal para nueva posición
- [ ] Selector de Holding padre (solo holdings tipo Investment)
- [ ] Campos: Nombre, Ticker, Moneda
- [ ] Auto-completado de ticker (opcional, futuro)
- [ ] Validación de campos requeridos
- [ ] Posición aparece en la lista tras crear

**Campos del formulario:**

| Campo    | Tipo   | Requerido | Validación                    |
| -------- | ------ | --------- | ------------------------------ |
| Holding  | Select | Sí       | Solo holdings Level=Investment |
| Name     | Text   | No        | Max 255 caracteres             |
| Ticker   | Text   | Sí       | Max 50 caracteres, uppercase   |
| Currency | Select | Sí       | Código ISO 4217               |

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-013: Editar Posición

```
Como usuario de My Bling,
Quiero poder editar los datos de una posición existente,
Para corregir errores o actualizar información.
```

**Criterios de Aceptación:**

- [ ] Botón de edición en cada fila
- [ ] Formulario pre-populado
- [ ] Mismas validaciones que al crear
- [ ] Cambios reflejados inmediatamente

**Puntos de Historia:** 2
**Prioridad:** MUST HAVE

---

#### US-014: Eliminar Posición

```
Como usuario de My Bling,
Quiero poder eliminar una posición que he vendido completamente,
Para mantener mi portfolio limpio.
```

**Criterios de Aceptación:**

- [ ] Botón de eliminación
- [ ] Diálogo de confirmación
- [ ] Advertencia si hay transacciones asociadas
- [ ] Eliminación en cascada opcional
- [ ] Posición desaparece de la lista

**Puntos de Historia:** 2
**Prioridad:** MUST HAVE

---

### EP-04: Transacciones

#### US-015: Lista de Transacciones de Holdings

```
Como usuario de My Bling,
Quiero ver todas las transacciones monetarias de mis holdings,
Para tener un historial completo de depósitos, retiros, ingresos y gastos.
```

**Criterios de Aceptación:**

- [ ] Tabla de transacciones: Fecha, Holding, Tipo, Importe, Moneda, Notas
- [ ] Filtrado por Holding y por Tipo
- [ ] Filtrado por rango de fechas
- [ ] Ordenación por fecha (más reciente primero)
- [ ] Suma total por tipo seleccionado
- [ ] Paginación para grandes volúmenes

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-016: Crear Transacción de Holding

```
Como usuario de My Bling,
Quiero poder registrar una transacción en un holding,
Para trackear depósitos, retiros, ingresos y gastos.
```

**Criterios de Aceptación:**

- [ ] Formulario modal
- [ ] Selector de Holding
- [ ] Campos: Fecha, Tipo (DEPOSIT, WITHDRAWAL, INCOME, EXPENSE), Importe, Moneda, Notas
- [ ] Validación de importe numérico
- [ ] Importe negativo automático para WITHDRAWAL/EXPENSE
- [ ] Transacción aparece en la lista tras crear

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-017: Lista de Transacciones de Posiciones

```
Como usuario de My Bling,
Quiero ver todas las operaciones sobre mis posiciones,
Para tener un historial de compras, ventas, dividendos y acciones corporativas.
```

**Criterios de Aceptación:**

- [ ] Tabla con: Fecha, Posición, Ticker, Tipo, Unidades, Precio, Importe Total, Moneda, Notas
- [ ] Filtrado por Posición, Tipo
- [ ] Cálculo automático de Importe si faltan datos
- [ ] Indicador de compra (verde) vs venta (rojo)
- [ ] Ordenación por fecha

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-018: Crear Transacción de Posición

```
Como usuario de My Bling,
Quiero poder registrar una operación sobre una posición,
Para trackear compras, ventas, dividendos y eventos corporativos.
```

**Criterios de Aceptación:**

- [ ] Formulario modal
- [ ] Selector de Posición
- [ ] Campos: Fecha, Tipo (BUY, SELL, INCOME, CORP.ACTION), Unidades, Precio por Unidad, Importe Total, Moneda, Notas
- [ ] Auto-cálculo de Importe = Unidades × Precio
- [ ] Unidades negativas automáticas para SELL
- [ ] Validación condicional (Unidades requeridas para BUY/SELL)

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-019: Editar Transacción

```
Como usuario de My Bling,
Quiero poder editar una transacción existente,
Para corregir errores de entrada.
```

**Criterios de Aceptación:**

- [ ] Botón de edición en cada fila
- [ ] Formulario pre-populado
- [ ] Recálculo automático de valoraciones afectadas
- [ ] Mensaje de confirmación

**Puntos de Historia:** 3
**Prioridad:** SHOULD HAVE

---

#### US-020: Eliminar Transacción

```
Como usuario de My Bling,
Quiero poder eliminar una transacción registrada por error,
Para mantener un historial exacto.
```

**Criterios de Aceptación:**

- [ ] Botón de eliminación
- [ ] Diálogo de confirmación
- [ ] Recálculo de valoraciones afectadas
- [ ] Transacción desaparece de la lista

**Puntos de Historia:** 2
**Prioridad:** SHOULD HAVE

---

### EP-06: Autenticación y Seguridad

#### US-021: Registro de Usuario

```
Como nuevo visitante,
Quiero poder crear una cuenta con mi email,
Para empezar a usar My Bling y que mis datos persistan.
```

**Criterios de Aceptación:**

- [ ] Formulario de registro: Email, Contraseña, Confirmar Contraseña
- [ ] Validación de formato de email
- [ ] Validación de fortaleza de contraseña (min 8 chars, mayúscula, número)
- [ ] Validación de contraseñas coincidentes
- [ ] Email de verificación enviado
- [ ] Cuenta activa tras verificación
- [ ] Redirección a onboarding tras verificar

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-022: Login de Usuario

```
Como usuario registrado,
Quiero poder iniciar sesión con mi email y contraseña,
Para acceder a mi información financiera de forma segura.
```

**Criterios de Aceptación:**

- [ ] Formulario de login: Email, Contraseña
- [ ] Opción "Recordarme" para sesión persistente
- [ ] Mensaje de error genérico ante credenciales incorrectas
- [ ] Bloqueo temporal tras 5 intentos fallidos
- [ ] Redirección a dashboard tras login exitoso

**Puntos de Historia:** 5
**Prioridad:** MUST HAVE

---

#### US-023: Recuperación de Contraseña

```
Como usuario que olvidó su contraseña,
Quiero poder restablecerla mediante mi email,
Para recuperar el acceso a mi cuenta.
```

**Criterios de Aceptación:**

- [ ] Enlace "¿Olvidaste tu contraseña?" en login
- [ ] Formulario para introducir email
- [ ] Email con enlace de recuperación (válido 24h)
- [ ] Formulario para nueva contraseña
- [ ] Mensaje de confirmación tras restablecer

**Puntos de Historia:** 3
**Prioridad:** MUST HAVE

---

#### US-024: Logout

```
Como usuario autenticado,
Quiero poder cerrar mi sesión,
Para proteger mi información financiera en dispositivos compartidos.
```

**Criterios de Aceptación:**

- [ ] Botón de logout visible en el header/menú
- [ ] Sesión invalidada en el servidor
- [ ] Redirección a login
- [ ] Datos locales limpiados (localStorage)

**Puntos de Historia:** 1
**Prioridad:** MUST HAVE

---

### EP-12: Experiencia Móvil

#### US-025: Diseño Responsive

```
Como usuario de My Bling,
Quiero poder acceder a la aplicación desde mi smartphone o tablet,
Para consultar y gestionar mi portfolio desde cualquier lugar.
```

**Criterios de Aceptación:**

- [ ] Layout adaptativo a diferentes resoluciones
- [ ] Sidebar colapsable en móvil
- [ ] Tablas con scroll horizontal en pantallas pequeñas
- [ ] Botones y elementos táctiles de tamaño adecuado (min 44px)
- [ ] Formularios usables en móvil
- [ ] Gráficos responsivos

**Puntos de Historia:** 8
**Prioridad:** MUST HAVE

---

#### US-026: Tema Oscuro / Claro

```
Como usuario de My Bling,
Quiero poder alternar entre modo oscuro y claro,
Para usar la aplicación cómodamente según mis preferencias y condiciones de luz.
```

**Criterios de Aceptación:**

- [ ] Toggle de tema visible en header
- [ ] Cambio instantáneo sin recarga
- [ ] Preferencia guardada en localStorage
- [ ] Respeto de preferencia del sistema operativo por defecto
- [ ] Todos los componentes con soporte para ambos temas

**Puntos de Historia:** 5
**Prioridad:** SHOULD HAVE

---

## 5. Historias de Usuario - Fase 2

### EP-05: Valoraciones Históricas

#### US-027: Registro de Valoración Manual

```
Como usuario de My Bling,
Quiero poder registrar el valor actual de un holding o posición manualmente,
Para mantener actualizado mi portfolio con valores de mercado.
```

**Criterios de Aceptación:**

- [ ] Botón "Actualizar valor" en cada holding/posición
- [ ] Formulario con: Fecha, Valor, Unidades (si aplica), Precio por Unidad (si aplica), Notas
- [ ] Source marcado como "MANUAL"
- [ ] Valoración guardada en histórico
- [ ] Dashboard actualizado inmediatamente

**Puntos de Historia:** 5
**Prioridad:** SHOULD HAVE

---

#### US-028: Historial de Valoraciones

```
Como usuario de My Bling,
Quiero ver el historial de valoraciones de un holding o posición,
Para analizar la evolución del valor en el tiempo.
```

**Criterios de Aceptación:**

- [ ] Lista de valoraciones históricas
- [ ] Gráfico de línea de evolución
- [ ] Cambio diario (absoluto y %)
- [ ] P/L no realizado vs precio de compra
- [ ] Exportación a CSV

**Puntos de Historia:** 8
**Prioridad:** SHOULD HAVE

---

#### US-029: Snapshot Diario del Portfolio

```
Como usuario de My Bling,
Quiero que el sistema guarde automáticamente un snapshot diario de mi portfolio,
Para poder ver tendencias y rendimiento a largo plazo.
```

**Criterios de Aceptación:**

- [ ] Generación automática diaria (o bajo demanda)
- [ ] Snapshot incluye: Total Activos, Pasivos, Patrimonio Neto, desglose por nivel
- [ ] Cálculo de variaciones: 1D, MTD, YTD
- [ ] Datos usados en gráfico de tendencia del dashboard

**Puntos de Historia:** 8
**Prioridad:** SHOULD HAVE

---

### EP-07: Multi-Moneda

#### US-030: Moneda Base del Usuario

```
Como usuario de My Bling,
Quiero poder configurar mi moneda base,
Para ver todos mis activos consolidados en una única divisa.
```

**Criterios de Aceptación:**

- [ ] Selector de moneda base en configuración
- [ ] Valores del dashboard convertidos a moneda base
- [ ] Indicador visual de moneda original vs convertida
- [ ] Tipo de cambio visible

**Puntos de Historia:** 3
**Prioridad:** SHOULD HAVE

---

#### US-031: Tipos de Cambio Automáticos

```
Como usuario de My Bling,
Quiero que los tipos de cambio se actualicen automáticamente,
Para tener valoraciones precisas de activos en distintas monedas.
```

**Criterios de Aceptación:**

- [ ] Integración con API de tipos de cambio gratuita
- [ ] Actualización diaria automática
- [ ] Tipos de cambio históricos para valoraciones pasadas
- [ ] Fallback a último tipo conocido si API falla
- [ ] Lista de monedas soportadas visible

**Puntos de Historia:** 8
**Prioridad:** COULD HAVE

---

### EP-08: Importación de Datos

#### US-032: Importar Holdings desde CSV

```
Como usuario de My Bling,
Quiero poder importar mis holdings desde un archivo CSV,
Para cargar mis datos financieros de forma masiva sin introducirlos uno a uno.
```

**Criterios de Aceptación:**

- [ ] Botón "Importar CSV" visible
- [ ] Soporte para formato estándar (template disponible)
- [ ] Preview de datos antes de confirmar
- [ ] Validación de formato y datos obligatorios
- [ ] Mapeo de columnas flexible
- [ ] Resumen de importación (X creados, Y errores)
- [ ] Log de errores descargable

**Puntos de Historia:** 13
**Prioridad:** SHOULD HAVE

---

#### US-033: Importar Transacciones desde CSV

```
Como usuario de My Bling,
Quiero poder importar transacciones históricas desde CSV,
Para cargar el historial de operaciones de mis brokers o bancos.
```

**Criterios de Aceptación:**

- [ ] Importación de holding_transactions y position_transactions
- [ ] Plantillas de mapeo para brokers comunes
- [ ] Detección automática de formato (fecha, decimales)
- [ ] Preview y validación antes de confirmar
- [ ] Manejo de duplicados

**Puntos de Historia:** 13
**Prioridad:** COULD HAVE

---

#### US-034: Exportar Datos a CSV

```
Como usuario de My Bling,
Quiero poder exportar mis datos a CSV,
Para hacer backups o análisis en otras herramientas.
```

**Criterios de Aceptación:**

- [ ] Exportación de Holdings, Posiciones, Transacciones, Valoraciones
- [ ] Selector de entidad a exportar
- [ ] Filtrado por fechas
- [ ] Descarga inmediata del archivo
- [ ] Formato compatible con Excel

**Puntos de Historia:** 5
**Prioridad:** SHOULD HAVE

---

## 6. Historias de Usuario - Fase 3 (Avanzado)

### EP-09: Reporting y Analytics

#### US-035: Informe de Rendimiento por Período

```
Como usuario de My Bling,
Quiero ver un informe de rendimiento de mi portfolio por período,
Para evaluar cómo han performado mis inversiones.
```

**Criterios de Aceptación:**

- [ ] Selector de período (mes, trimestre, año, custom)
- [ ] Rendimiento absoluto y porcentual
- [ ] Comparativa vs período anterior
- [ ] Desglose por holding/posición
- [ ] Contribución de cada activo al rendimiento total
- [ ] Gráficos de barra comparativos

**Puntos de Historia:** 13
**Prioridad:** COULD HAVE

---

#### US-036: Análisis de Diversificación

```
Como usuario de My Bling,
Quiero ver un análisis de la diversificación de mi portfolio,
Para identificar concentraciones de riesgo.
```

**Criterios de Aceptación:**

- [ ] Gráfico de diversificación por Level, Class, Type
- [ ] Matriz de correlación (si hay datos suficientes)
- [ ] Alertas de concentración excesiva (>50% en un activo)
- [ ] Comparativa con benchmarks de diversificación
- [ ] Recomendaciones de rebalanceo

**Puntos de Historia:** 13
**Prioridad:** COULD HAVE

---

#### US-037: P/L Realizado vs No Realizado

```
Como usuario de My Bling,
Quiero ver un desglose de ganancias/pérdidas realizadas y no realizadas,
Para entender mi situación fiscal y el rendimiento real de mis inversiones.
```

**Criterios de Aceptación:**

- [ ] P/L realizado (de ventas efectuadas)
- [ ] P/L no realizado (posiciones abiertas)
- [ ] Desglose por posición
- [ ] Filtrado por año fiscal
- [ ] Base de coste detallada

**Puntos de Historia:** 8
**Prioridad:** COULD HAVE

---

### EP-10: Presupuestos y Metas

#### US-038: Crear Meta Financiera

```
Como usuario de My Bling,
Quiero poder establecer metas financieras,
Para tener objetivos claros de ahorro e inversión.
```

**Criterios de Aceptación:**

- [ ] Creación de meta: Nombre, Importe objetivo, Fecha límite, Holding asociado (opcional)
- [ ] Tipos de meta: Ahorro, Inversión, Pago de deuda
- [ ] Barra de progreso visual
- [ ] Cálculo de aportación mensual necesaria
- [ ] Notificación al alcanzar la meta

**Puntos de Historia:** 8
**Prioridad:** COULD HAVE

---

#### US-039: Dashboard de Metas

```
Como usuario de My Bling,
Quiero ver un dashboard con el progreso de todas mis metas,
Para mantenerme motivado y en track.
```

**Criterios de Aceptación:**

- [ ] Lista de metas activas
- [ ] Progreso visual (% completado)
- [ ] Tiempo restante
- [ ] Proyección vs objetivo
- [ ] Histórico de metas alcanzadas

**Puntos de Historia:** 5
**Prioridad:** COULD HAVE

---

### EP-11: Notificaciones y Alertas

#### US-040: Alertas de Cambio Significativo

```
Como usuario de My Bling,
Quiero recibir alertas cuando el valor de una posición cambie significativamente,
Para estar informado de movimientos importantes sin revisar constantemente.
```

**Criterios de Aceptación:**

- [ ] Configuración de umbral de alerta (ej. ±5%)
- [ ] Alerta in-app cuando se supera umbral
- [ ] Notificación push opcional (si PWA)
- [ ] Email opcional (configurable)
- [ ] Historial de alertas

**Puntos de Historia:** 8
**Prioridad:** COULD HAVE

---

#### US-041: Recordatorio de Valoración

```
Como usuario de My Bling,
Quiero recibir recordatorios para actualizar valoraciones de activos manuales,
Para mantener mi portfolio actualizado.
```

**Criterios de Aceptación:**

- [ ] Configuración de frecuencia (diario, semanal, mensual)
- [ ] Notificación in-app
- [ ] Lista de holdings/posiciones pendientes de valorar
- [ ] Link directo para actualizar

**Puntos de Historia:** 5
**Prioridad:** COULD HAVE

---

## 7. Historias de Usuario - Futuras Mejoras

### Integraciones Automáticas

#### US-042: Conexión con Broker vía API

```
Como usuario de My Bling,
Quiero conectar mi cuenta de broker para importar posiciones automáticamente,
Para tener datos actualizados sin entrada manual.
```

**Criterios de Aceptación:**

- [ ] Integración con APIs de brokers populares (Interactive Brokers, Degiro, etc.)
- [ ] Autorización OAuth segura
- [ ] Sincronización de posiciones y transacciones
- [ ] Actualización automática diaria
- [ ] Gestión de conexiones (conectar/desconectar)

**Puntos de Historia:** 21
**Prioridad:** WON'T HAVE (MVP)

---

#### US-043: Cotizaciones en Tiempo Real

```
Como usuario de My Bling,
Quiero que las cotizaciones de mis acciones y cryptos se actualicen automáticamente,
Para ver valores de mercado actuales sin introducirlos manualmente.
```

**Criterios de Aceptación:**

- [ ] Integración con API de cotizaciones (Yahoo Finance, CoinGecko, etc.)
- [ ] Actualización configurable (15min, 1h, diaria)
- [ ] Indicador de última actualización
- [ ] Source marcado como "API"
- [ ] Fallback a último precio conocido

**Puntos de Historia:** 13
**Prioridad:** WON'T HAVE (MVP)

---

### Finanzas Avanzadas

#### US-044: Gestión de Carteras Múltiples

```
Como usuario de My Bling,
Quiero poder crear múltiples carteras (portfolios),
Para separar mis finanzas personales de las de inversión o las familiares.
```

**Criterios de Aceptación:**

- [ ] Creación de portfolios separados
- [ ] Vista consolidada "Todos los portfolios"
- [ ] Navegación rápida entre portfolios
- [ ] Holdings asignados a un portfolio específico
- [ ] Dashboard por portfolio

**Puntos de Historia:** 13
**Prioridad:** WON'T HAVE (MVP)

---

#### US-045: Presupuesto Mensual

```
Como usuario de My Bling,
Quiero poder establecer un presupuesto mensual por categorías,
Para controlar mis gastos y mejorar mis hábitos financieros.
```

**Criterios de Aceptación:**

- [ ] Categorías de gasto personalizables
- [ ] Asignación de presupuesto por categoría
- [ ] Tracking de gasto vs presupuesto
- [ ] Alertas al acercarse al límite
- [ ] Análisis de tendencia mensual

**Puntos de Historia:** 13
**Prioridad:** WON'T HAVE (MVP)

---

### Colaboración

#### US-046: Cartera Compartida

```
Como usuario de My Bling,
Quiero poder compartir una cartera con mi pareja o familia,
Para gestionar finanzas conjuntas de forma colaborativa.
```

**Criterios de Aceptación:**

- [ ] Invitación por email a colaborador
- [ ] Permisos: Visualización, Edición, Admin
- [ ] Actividad de colaboradores visible
- [ ] Gestión de accesos (añadir/revocar)

**Puntos de Historia:** 13
**Prioridad:** WON'T HAVE (MVP)

---

## 8. Requisitos No Funcionales

### RNF-001: Rendimiento

```
La aplicación debe cargar el dashboard principal en menos de 2 segundos
en conexiones 4G estándar.
```

**Criterios de Aceptación:**

- [ ] First Contentful Paint < 1s
- [ ] Time to Interactive < 2s
- [ ] Lighthouse Performance Score > 90
- [ ] Bundle size < 500KB

---

### RNF-002: Seguridad

```
Todos los datos financieros deben transmitirse y almacenarse de forma segura,
cumpliendo con GDPR.
```

**Criterios de Aceptación:**

- [ ] HTTPS obligatorio
- [ ] Autenticación con JWT tokens
- [ ] Contraseñas hasheadas con bcrypt
- [ ] Row Level Security (RLS) en base de datos
- [ ] Opción de exportar/eliminar todos los datos (GDPR)
- [ ] No venta de datos a terceros

---

### RNF-003: Disponibilidad

```
La aplicación debe tener una disponibilidad del 99.9%.
```

**Criterios de Aceptación:**

- [ ] Hosting en plataforma con SLA 99.9%
- [ ] Monitorización de uptime
- [ ] Alertas ante caídas
- [ ] Plan de disaster recovery

---

### RNF-004: Usabilidad

```
Un usuario nuevo debe poder añadir su primer holding en menos de 2 minutos
sin necesidad de tutorial.
```

**Criterios de Aceptación:**

- [ ] UI intuitiva y auto-explicativa
- [ ] Tooltips en campos complejos
- [ ] Mensajes de error claros y accionables
- [ ] Confirmaciones visuales de acciones
- [ ] Accesibilidad WCAG 2.1 AA

---

### RNF-005: Escalabilidad

```
La arquitectura debe soportar hasta 10,000 usuarios concurrentes
sin degradación de rendimiento.
```

**Criterios de Aceptación:**

- [ ] Arquitectura serverless o auto-scaling
- [ ] CDN para assets estáticos
- [ ] Queries optimizadas con índices
- [ ] Paginación de listas largas

---

## 9. Definición de Done

Una historia de usuario se considera **DONE** cuando:

1. **Código Completo**: Todo el código necesario ha sido escrito
2. **Tests Pasando**: Tests unitarios y de integración escritos y pasando
3. **Code Review**: Código revisado y aprobado por un peer
4. **QA Verificado**: Funcionalidad probada en entorno de staging
5. **Criterios Cumplidos**: Todos los criterios de aceptación verificados
6. **Sin Regresiones**: No se han introducido bugs en funcionalidad existente
7. **Documentación**: README/comentarios actualizados si aplica
8. **Deployed**: Código desplegado en producción
9. **Métricas**: Analytics configurados para la feature

---

## 10. Priorización MoSCoW

### MUST HAVE (MVP)

| ID              | Historia                       | Puntos       |
| --------------- | ------------------------------ | ------------ |
| US-001          | Dashboard Principal            | 8            |
| US-002          | Gráfico de Distribución      | 5            |
| US-003          | Top Holdings                   | 3            |
| US-006          | Lista de Holdings              | 5            |
| US-007          | Crear Holding                  | 5            |
| US-008          | Editar Holding                 | 3            |
| US-009          | Eliminar Holding               | 3            |
| US-011          | Lista de Posiciones            | 5            |
| US-012          | Crear Posición                | 5            |
| US-013          | Editar Posición               | 2            |
| US-014          | Eliminar Posición             | 2            |
| US-015          | Lista Transacciones Holdings   | 5            |
| US-016          | Crear Transacción Holding     | 5            |
| US-017          | Lista Transacciones Posiciones | 5            |
| US-018          | Crear Transacción Posición   | 5            |
| US-021          | Registro de Usuario            | 5            |
| US-022          | Login                          | 5            |
| US-023          | Recuperar Contraseña          | 3            |
| US-024          | Logout                         | 1            |
| US-025          | Diseño Responsive             | 8            |
| **Total** |                                | **88** |

### SHOULD HAVE

| ID              | Historia                | Puntos       |
| --------------- | ----------------------- | ------------ |
| US-004          | Gráfico de Tendencia   | 8            |
| US-005          | Transacciones Recientes | 3            |
| US-010          | Detalle de Holding      | 8            |
| US-019          | Editar Transacción     | 3            |
| US-020          | Eliminar Transacción   | 2            |
| US-026          | Tema Oscuro/Claro       | 5            |
| US-027          | Valoración Manual      | 5            |
| US-028          | Historial Valoraciones  | 8            |
| US-029          | Snapshot Diario         | 8            |
| US-030          | Moneda Base             | 3            |
| US-032          | Importar Holdings CSV   | 13           |
| US-034          | Exportar a CSV          | 5            |
| **Total** |                         | **71** |

### COULD HAVE

| ID              | Historia                      | Puntos       |
| --------------- | ----------------------------- | ------------ |
| US-031          | Tipos de Cambio Automáticos  | 8            |
| US-033          | Importar Transacciones CSV    | 13           |
| US-035          | Informe de Rendimiento        | 13           |
| US-036          | Análisis Diversificación    | 13           |
| US-037          | P/L Realizado vs No Realizado | 8            |
| US-038          | Crear Meta Financiera         | 8            |
| US-039          | Dashboard de Metas            | 5            |
| US-040          | Alertas Cambio Significativo  | 8            |
| US-041          | Recordatorio Valoración      | 5            |
| **Total** |                               | **81** |

### WON'T HAVE (Esta versión)

- US-042: Conexión con Broker vía API
- US-043: Cotizaciones en Tiempo Real
- US-044: Gestión de Carteras Múltiples
- US-045: Presupuesto Mensual
- US-046: Cartera Compartida

---

## Apéndice: Modelo de Datos de Referencia

Las historias de usuario están alineadas con el siguiente modelo de datos:

- **Holdings**: Cuentas, inversiones, inmuebles, deudas
- **Holding Transactions**: Depósitos, retiros, ingresos, gastos
- **Positions**: Activos específicos (acciones, cryptos, etc.)
- **Position Transactions**: Compras, ventas, dividendos, acciones corporativas
- **Valuations**: Valoraciones históricas diarias
- **Daily Portfolio Snapshots**: Resumen diario del patrimonio

Para más detalles, consultar [data_model.md](file:///Users/iberzosa/Documents/Projects/My%20Bling/Projects/MyBling/documents/data/data_model.md).

---

*Documento generado el 2025-12-08*
*Versión: 1.0*
