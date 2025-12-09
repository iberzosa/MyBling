# My Bling - User Stories (Jira Import Format)

**Formato Compatible con Jira CSV Import**

Este documento contiene las historias de usuario en un formato estructurado para importación a Jira u otras herramientas de gestión de proyectos.

---

## Instrucciones de Importación a Jira

1. Copiar la tabla deseada a un archivo .csv
2. En Jira, ir a **Projects > Import Issues > CSV**
3. Mapear columnas según la estructura
4. Revisar y confirmar importación

---

## Campos del Formato

| Campo | Descripción |
|-------|-------------|
| Issue Type | Story, Epic, Task |
| Summary | Título corto de la historia |
| Description | Descripción completa en formato As a... I want... So that... |
| Epic Link | Épica a la que pertenece |
| Priority | Highest, High, Medium, Low, Lowest |
| Story Points | Estimación de esfuerzo |
| Labels | Etiquetas de categorización |
| Sprint | Sprint asignado (si aplica) |
| Acceptance Criteria | Criterios de aceptación |
| Component | Componente de la aplicación |

---

## ÉPICAS

| Issue Type | Summary | Description | Priority | Labels |
|------------|---------|-------------|----------|--------|
| Epic | EP-01: Visión General del Portfolio | Dashboard con métricas clave del portfolio, patrimonio neto, distribución de activos y tendencias. Incluye KPIs principales y gráficos interactivos. | Highest | mvp, dashboard, core |
| Epic | EP-02: Gestión de Holdings | CRUD completo para gestión de holdings (cuentas, inversiones, inmuebles, deudas). Formularios de creación, edición, eliminación y vista detallada. | Highest | mvp, holdings, crud |
| Epic | EP-03: Gestión de Posiciones | Gestión de posiciones específicas dentro de holdings de inversión (acciones, cryptos, fondos). CRUD completo con vinculación a holdings padre. | Highest | mvp, positions, crud |
| Epic | EP-04: Transacciones | Registro y gestión de transacciones de holdings (depósitos, retiros) y posiciones (compras, ventas, dividendos). | Highest | mvp, transactions |
| Epic | EP-05: Valoraciones Históricas | Sistema de valoraciones diarias para tracking de evolución del portfolio. Registro manual y automático de valores. | High | phase2, valuations |
| Epic | EP-06: Autenticación y Seguridad | Sistema de autenticación seguro con registro, login, recuperación de contraseña. Cumplimiento GDPR. | Highest | mvp, security, auth |
| Epic | EP-07: Multi-Moneda | Soporte para múltiples divisas con conversión automática a moneda base del usuario. | High | phase2, currency |
| Epic | EP-08: Importación de Datos | Importación masiva de datos desde CSV. Templates para holdings, posiciones y transacciones. | High | phase2, import-export |
| Epic | EP-09: Reporting y Analytics | Informes avanzados de rendimiento, diversificación, P/L realizado vs no realizado. | Medium | phase3, analytics |
| Epic | EP-10: Presupuestos y Metas | Establecimiento y seguimiento de metas financieras de ahorro e inversión. | Medium | phase3, goals |
| Epic | EP-11: Notificaciones y Alertas | Sistema de alertas para cambios significativos, recordatorios de valoración, vencimientos. | Medium | phase3, notifications |
| Epic | EP-12: Experiencia Móvil | PWA optimizada, diseño responsive, soporte de tema oscuro/claro. | Highest | mvp, mobile, ux |

---

## HISTORIAS DE USUARIO - MVP (PHASE 1)

### EP-01: Visión General del Portfolio

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-001: Dashboard Principal | **As a** usuario de My Bling, **I want** ver un dashboard con mi situación financiera completa, **So that** tenga una visión rápida y clara de mi patrimonio en un solo vistazo. | EP-01 | Highest | 8 | mvp, must-have | Dashboard | 1. Dashboard muestra fecha/hora de última actualización; 2. Se visualiza Patrimonio Neto (Activos - Pasivos); 3. Se muestra Total de Activos (Inversiones + Efectivo); 4. Se muestra Total de Pasivos (Deudas); 5. Se visualiza número de Holdings activos; 6. Se visualiza número de Posiciones activas; 7. Valores formateados según moneda base; 8. Dashboard carga en menos de 2 segundos |
| Story | US-002: Gráfico de Distribución de Activos | **As a** usuario de My Bling, **I want** ver un gráfico de tarta con la distribución de mis activos por categoría, **So that** entienda visualmente cómo está diversificado mi patrimonio. | EP-01 | Highest | 5 | mvp, must-have | Charts | 1. Gráfico de tarta (pie chart) interactivo; 2. Segmentación por Level (Investment, Cash, Debt); 3. Colores distintivos por categoría; 4. Tooltip al hover mostrando valor y porcentaje; 5. Leyenda con nombres de categorías; 6. Opción para filtrar/ocultar categorías |
| Story | US-003: Top Holdings | **As a** usuario de My Bling, **I want** ver una lista de mis principales holdings ordenados por valor, **So that** identifique rápidamente dónde tengo concentrado mi patrimonio. | EP-01 | Highest | 3 | mvp, must-have | Dashboard | 1. Lista de top 5 holdings por valor; 2. Muestra nombre, tipo, valor y porcentaje del total; 3. Indicador visual de proporción (barra de progreso); 4. Click para navegar al detalle del holding; 5. Ordenación por valor descendente |
| Story | US-004: Gráfico de Tendencia del Portfolio | **As a** usuario de My Bling, **I want** ver un gráfico de línea con la evolución de mi patrimonio neto en el tiempo, **So that** visualice cómo ha crecido o decrecido mi riqueza. | EP-01 | High | 8 | should-have | Charts | 1. Gráfico de línea temporal con datos históricos; 2. Selector de período (1M, 3M, 6M, 1Y, YTD, ALL); 3. Línea de patrimonio neto; 4. Áreas sombreadas opcionales para activos vs pasivos; 5. Tooltip con valor exacto por fecha; 6. Indicador de variación respecto período anterior |
| Story | US-005: Transacciones Recientes | **As a** usuario de My Bling, **I want** ver mis transacciones más recientes en el dashboard, **So that** esté al día con la actividad de mi portfolio. | EP-01 | High | 3 | should-have | Dashboard | 1. Lista de últimas 5-10 transacciones; 2. Muestra fecha, tipo, importe, descripción; 3. Iconos por tipo de transacción; 4. Color coding (verde ingresos, rojo gastos); 5. Link "Ver todas" para navegación |

---

### EP-02: Gestión de Holdings

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-006: Lista de Holdings | **As a** usuario de My Bling, **I want** ver una lista completa de todos mis holdings, **So that** gestione mis cuentas, inversiones e inmuebles en un solo lugar. | EP-02 | Highest | 5 | mvp, must-have | Holdings | 1. Tabla con columnas: Nombre, Nivel, Clase, Tipo, Valor, Moneda; 2. Filtrado por Nivel (Investment, Cash, Debt); 3. Búsqueda por nombre; 4. Ordenación por cualquier columna; 5. Badge indicador del número total; 6. Paginación si >20 holdings |
| Story | US-007: Crear Nuevo Holding | **As a** usuario de My Bling, **I want** poder crear un nuevo holding (cuenta, inversión, inmueble, deuda), **So that** añada nuevos activos o pasivos a mi portfolio. | EP-02 | Highest | 5 | mvp, must-have | Holdings | 1. Formulario modal para nuevo holding; 2. Campos requeridos: Nombre, Nivel, Clase, Tipo, Moneda; 3. Campo opcional: Notas; 4. Selector jerárquico Level → Class → Type; 5. Validación de campos requeridos; 6. Mensaje de confirmación tras crear; 7. Holding aparece en lista tras crear |
| Story | US-008: Editar Holding | **As a** usuario de My Bling, **I want** poder editar los datos de un holding existente, **So that** mantenga actualizada la información de mis activos y pasivos. | EP-02 | Highest | 3 | mvp, must-have | Holdings | 1. Botón de edición en cada fila; 2. Formulario pre-populado con datos actuales; 3. Mismas validaciones que al crear; 4. Mensaje de confirmación tras guardar; 5. Cambios reflejados inmediatamente |
| Story | US-009: Eliminar Holding | **As a** usuario de My Bling, **I want** poder eliminar un holding que ya no poseo, **So that** mantenga mi portfolio limpio y actualizado. | EP-02 | Highest | 3 | mvp, must-have | Holdings | 1. Botón de eliminación en cada fila; 2. Diálogo de confirmación; 3. Mensaje de advertencia si tiene posiciones asociadas; 4. Eliminación en cascada opcional; 5. Mensaje de confirmación tras eliminar |
| Story | US-010: Ver Detalle de Holding | **As a** usuario de My Bling, **I want** ver una página de detalle de un holding específico, **So that** analice en profundidad ese activo incluyendo posiciones y transacciones. | EP-02 | High | 8 | should-have | Holdings | 1. Vista de detalle al hacer click; 2. Información completa del holding; 3. Lista de posiciones asociadas; 4. Lista de transacciones del holding; 5. Gráfico de evolución del valor; 6. Botones de editar y eliminar |

---

### EP-03: Gestión de Posiciones

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-011: Lista de Posiciones | **As a** usuario de My Bling, **I want** ver una lista de todas mis posiciones (acciones, cryptos, etc.), **So that** gestione activos específicos dentro de mis holdings de inversión. | EP-03 | Highest | 5 | mvp, must-have | Positions | 1. Tabla con: Nombre, Ticker, Holding padre, Valor actual, P/L; 2. Filtrado por Holding; 3. Búsqueda por nombre o ticker; 4. Ordenación por valor, P/L, nombre; 5. Indicador ganancia/pérdida (verde/rojo); 6. Badge con número total |
| Story | US-012: Crear Nueva Posición | **As a** usuario de My Bling, **I want** poder añadir una nueva posición a un holding de inversión, **So that** trackee acciones, fondos, criptomonedas y otros activos. | EP-03 | Highest | 5 | mvp, must-have | Positions | 1. Formulario modal; 2. Selector de Holding padre (solo Investment); 3. Campos: Nombre, Ticker, Moneda; 4. Validación de campos requeridos; 5. Posición aparece en lista tras crear |
| Story | US-013: Editar Posición | **As a** usuario de My Bling, **I want** poder editar los datos de una posición existente, **So that** corrija errores o actualice información. | EP-03 | Highest | 2 | mvp, must-have | Positions | 1. Botón de edición en cada fila; 2. Formulario pre-populado; 3. Mismas validaciones que al crear; 4. Cambios reflejados inmediatamente |
| Story | US-014: Eliminar Posición | **As a** usuario de My Bling, **I want** poder eliminar una posición vendida completamente, **So that** mantenga mi portfolio limpio. | EP-03 | Highest | 2 | mvp, must-have | Positions | 1. Botón de eliminación; 2. Diálogo de confirmación; 3. Advertencia si hay transacciones asociadas; 4. Eliminación en cascada opcional; 5. Posición desaparece de la lista |

---

### EP-04: Transacciones

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-015: Lista de Transacciones de Holdings | **As a** usuario de My Bling, **I want** ver todas las transacciones monetarias de mis holdings, **So that** tenga historial completo de depósitos, retiros, ingresos y gastos. | EP-04 | Highest | 5 | mvp, must-have | Transactions | 1. Tabla: Fecha, Holding, Tipo, Importe, Moneda, Notas; 2. Filtrado por Holding y Tipo; 3. Filtrado por rango de fechas; 4. Ordenación por fecha; 5. Suma total por tipo; 6. Paginación |
| Story | US-016: Crear Transacción de Holding | **As a** usuario de My Bling, **I want** poder registrar una transacción en un holding, **So that** trackee depósitos, retiros, ingresos y gastos. | EP-04 | Highest | 5 | mvp, must-have | Transactions | 1. Formulario modal; 2. Selector de Holding; 3. Campos: Fecha, Tipo, Importe, Moneda, Notas; 4. Validación de importe numérico; 5. Importe negativo automático para WITHDRAWAL/EXPENSE; 6. Transacción aparece en lista |
| Story | US-017: Lista de Transacciones de Posiciones | **As a** usuario de My Bling, **I want** ver todas las operaciones sobre mis posiciones, **So that** tenga historial de compras, ventas, dividendos y acciones corporativas. | EP-04 | Highest | 5 | mvp, must-have | Transactions | 1. Tabla: Fecha, Posición, Ticker, Tipo, Unidades, Precio, Importe, Moneda, Notas; 2. Filtrado por Posición y Tipo; 3. Cálculo automático de Importe; 4. Indicador compra (verde) vs venta (rojo); 5. Ordenación por fecha |
| Story | US-018: Crear Transacción de Posición | **As a** usuario de My Bling, **I want** poder registrar una operación sobre una posición, **So that** trackee compras, ventas, dividendos y eventos corporativos. | EP-04 | Highest | 5 | mvp, must-have | Transactions | 1. Formulario modal; 2. Selector de Posición; 3. Campos: Fecha, Tipo, Unidades, Precio, Importe, Moneda, Notas; 4. Auto-cálculo Importe = Unidades × Precio; 5. Unidades negativas para SELL; 6. Validación condicional |
| Story | US-019: Editar Transacción | **As a** usuario de My Bling, **I want** poder editar una transacción existente, **So that** corrija errores de entrada. | EP-04 | High | 3 | should-have | Transactions | 1. Botón de edición en cada fila; 2. Formulario pre-populado; 3. Recálculo automático de valoraciones; 4. Mensaje de confirmación |
| Story | US-020: Eliminar Transacción | **As a** usuario de My Bling, **I want** poder eliminar una transacción registrada por error, **So that** mantenga historial exacto. | EP-04 | High | 2 | should-have | Transactions | 1. Botón de eliminación; 2. Diálogo de confirmación; 3. Recálculo de valoraciones; 4. Transacción desaparece |

---

### EP-06: Autenticación y Seguridad

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-021: Registro de Usuario | **As a** nuevo visitante, **I want** poder crear una cuenta con mi email, **So that** empiece a usar My Bling y mis datos persistan. | EP-06 | Highest | 5 | mvp, must-have | Auth | 1. Formulario: Email, Contraseña, Confirmar; 2. Validación formato email; 3. Validación fortaleza contraseña; 4. Validación contraseñas coincidentes; 5. Email de verificación; 6. Cuenta activa tras verificación; 7. Redirección a onboarding |
| Story | US-022: Login de Usuario | **As a** usuario registrado, **I want** poder iniciar sesión con mi email y contraseña, **So that** acceda a mi información financiera de forma segura. | EP-06 | Highest | 5 | mvp, must-have | Auth | 1. Formulario: Email, Contraseña; 2. Opción "Recordarme"; 3. Mensaje de error genérico; 4. Bloqueo temporal tras 5 intentos fallidos; 5. Redirección a dashboard tras login exitoso |
| Story | US-023: Recuperación de Contraseña | **As a** usuario que olvidó su contraseña, **I want** poder restablecerla mediante mi email, **So that** recupere el acceso a mi cuenta. | EP-06 | Highest | 3 | mvp, must-have | Auth | 1. Enlace "¿Olvidaste tu contraseña?"; 2. Formulario para email; 3. Email con enlace (válido 24h); 4. Formulario para nueva contraseña; 5. Mensaje de confirmación |
| Story | US-024: Logout | **As a** usuario autenticado, **I want** poder cerrar mi sesión, **So that** proteja mi información en dispositivos compartidos. | EP-06 | Highest | 1 | mvp, must-have | Auth | 1. Botón de logout visible; 2. Sesión invalidada en servidor; 3. Redirección a login; 4. Datos locales limpiados |

---

### EP-12: Experiencia Móvil

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-025: Diseño Responsive | **As a** usuario de My Bling, **I want** poder acceder desde smartphone o tablet, **So that** consulte y gestione mi portfolio desde cualquier lugar. | EP-12 | Highest | 8 | mvp, must-have | UI/UX | 1. Layout adaptativo a diferentes resoluciones; 2. Sidebar colapsable en móvil; 3. Tablas con scroll horizontal; 4. Botones táctiles min 44px; 5. Formularios usables en móvil; 6. Gráficos responsivos |
| Story | US-026: Tema Oscuro / Claro | **As a** usuario de My Bling, **I want** poder alternar entre modo oscuro y claro, **So that** use la app cómodamente según mis preferencias. | EP-12 | High | 5 | should-have | UI/UX | 1. Toggle de tema en header; 2. Cambio instantáneo sin recarga; 3. Preferencia guardada en localStorage; 4. Respeto preferencia del SO; 5. Todos los componentes con soporte |

---

## HISTORIAS DE USUARIO - PHASE 2

### EP-05: Valoraciones Históricas

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-027: Registro de Valoración Manual | **As a** usuario de My Bling, **I want** poder registrar el valor actual de un holding o posición manualmente, **So that** mantenga actualizado mi portfolio con valores de mercado. | EP-05 | High | 5 | should-have | Valuations | 1. Botón "Actualizar valor" en cada holding/posición; 2. Formulario: Fecha, Valor, Unidades (si aplica), Precio, Notas; 3. Source marcado como "MANUAL"; 4. Valoración guardada en histórico; 5. Dashboard actualizado inmediatamente |
| Story | US-028: Historial de Valoraciones | **As a** usuario de My Bling, **I want** ver el historial de valoraciones de un holding o posición, **So that** analice la evolución del valor en el tiempo. | EP-05 | High | 8 | should-have | Valuations | 1. Lista de valoraciones históricas; 2. Gráfico de línea de evolución; 3. Cambio diario (absoluto y %); 4. P/L no realizado vs precio de compra; 5. Exportación a CSV |
| Story | US-029: Snapshot Diario del Portfolio | **As a** usuario de My Bling, **I want** que el sistema guarde automáticamente un snapshot diario de mi portfolio, **So that** pueda ver tendencias y rendimiento a largo plazo. | EP-05 | High | 8 | should-have | Valuations | 1. Generación automática diaria; 2. Snapshot incluye: Total Activos, Pasivos, Patrimonio Neto; 3. Cálculo de variaciones: 1D, MTD, YTD; 4. Datos usados en gráfico de tendencia |

---

### EP-07: Multi-Moneda

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-030: Moneda Base del Usuario | **As a** usuario de My Bling, **I want** poder configurar mi moneda base, **So that** vea todos mis activos consolidados en una única divisa. | EP-07 | High | 3 | should-have | Currency | 1. Selector de moneda base en configuración; 2. Valores del dashboard convertidos; 3. Indicador visual de moneda original vs convertida; 4. Tipo de cambio visible |
| Story | US-031: Tipos de Cambio Automáticos | **As a** usuario de My Bling, **I want** que los tipos de cambio se actualicen automáticamente, **So that** tenga valoraciones precisas en distintas monedas. | EP-07 | Medium | 8 | could-have | Currency | 1. Integración con API de tipos de cambio; 2. Actualización diaria automática; 3. Tipos históricos para valoraciones pasadas; 4. Fallback a último tipo conocido; 5. Lista de monedas soportadas |

---

### EP-08: Importación de Datos

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-032: Importar Holdings desde CSV | **As a** usuario de My Bling, **I want** poder importar holdings desde un archivo CSV, **So that** cargue mis datos de forma masiva. | EP-08 | High | 13 | should-have | Import/Export | 1. Botón "Importar CSV" visible; 2. Soporte para formato estándar; 3. Preview antes de confirmar; 4. Validación de formato y datos; 5. Mapeo de columnas flexible; 6. Resumen de importación; 7. Log de errores |
| Story | US-033: Importar Transacciones desde CSV | **As a** usuario de My Bling, **I want** poder importar transacciones históricas desde CSV, **So that** cargue historial de mis brokers o bancos. | EP-08 | Medium | 13 | could-have | Import/Export | 1. Importación de holding y position transactions; 2. Plantillas para brokers comunes; 3. Detección automática de formato; 4. Preview y validación; 5. Manejo de duplicados |
| Story | US-034: Exportar Datos a CSV | **As a** usuario de My Bling, **I want** poder exportar mis datos a CSV, **So that** haga backups o análisis en otras herramientas. | EP-08 | High | 5 | should-have | Import/Export | 1. Exportación de Holdings, Posiciones, Transacciones, Valoraciones; 2. Selector de entidad; 3. Filtrado por fechas; 4. Descarga inmediata; 5. Formato compatible con Excel |

---

## HISTORIAS DE USUARIO - PHASE 3

### EP-09: Reporting y Analytics

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-035: Informe de Rendimiento por Período | **As a** usuario de My Bling, **I want** ver un informe de rendimiento por período, **So that** evalúe el performance de mis inversiones. | EP-09 | Medium | 13 | could-have | Analytics | 1. Selector de período (mes, trimestre, año, custom); 2. Rendimiento absoluto y porcentual; 3. Comparativa vs período anterior; 4. Desglose por holding/posición; 5. Contribución de cada activo; 6. Gráficos de barra |
| Story | US-036: Análisis de Diversificación | **As a** usuario de My Bling, **I want** ver un análisis de diversificación de mi portfolio, **So that** identifique concentraciones de riesgo. | EP-09 | Medium | 13 | could-have | Analytics | 1. Gráfico de diversificación por Level, Class, Type; 2. Matriz de correlación; 3. Alertas de concentración excesiva; 4. Comparativa con benchmarks; 5. Recomendaciones de rebalanceo |
| Story | US-037: P/L Realizado vs No Realizado | **As a** usuario de My Bling, **I want** ver desglose de ganancias/pérdidas realizadas y no realizadas, **So that** entienda mi situación fiscal y rendimiento real. | EP-09 | Medium | 8 | could-have | Analytics | 1. P/L realizado (de ventas); 2. P/L no realizado (posiciones abiertas); 3. Desglose por posición; 4. Filtrado por año fiscal; 5. Base de coste detallada |

---

### EP-10: Presupuestos y Metas

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-038: Crear Meta Financiera | **As a** usuario de My Bling, **I want** poder establecer metas financieras, **So that** tenga objetivos claros de ahorro e inversión. | EP-10 | Medium | 8 | could-have | Goals | 1. Creación: Nombre, Importe, Fecha, Holding asociado; 2. Tipos: Ahorro, Inversión, Pago de deuda; 3. Barra de progreso visual; 4. Cálculo de aportación mensual necesaria; 5. Notificación al alcanzar meta |
| Story | US-039: Dashboard de Metas | **As a** usuario de My Bling, **I want** ver un dashboard con el progreso de mis metas, **So that** me mantenga motivado y en track. | EP-10 | Medium | 5 | could-have | Goals | 1. Lista de metas activas; 2. Progreso visual (% completado); 3. Tiempo restante; 4. Proyección vs objetivo; 5. Histórico de metas alcanzadas |

---

### EP-11: Notificaciones y Alertas

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-040: Alertas de Cambio Significativo | **As a** usuario de My Bling, **I want** recibir alertas cuando el valor de una posición cambie significativamente, **So that** esté informado sin revisar constantemente. | EP-11 | Medium | 8 | could-have | Notifications | 1. Configuración de umbral (ej. ±5%); 2. Alerta in-app cuando se supera; 3. Notificación push opcional; 4. Email opcional; 5. Historial de alertas |
| Story | US-041: Recordatorio de Valoración | **As a** usuario de My Bling, **I want** recibir recordatorios para actualizar valoraciones de activos manuales, **So that** mantenga mi portfolio actualizado. | EP-11 | Medium | 5 | could-have | Notifications | 1. Configuración de frecuencia; 2. Notificación in-app; 3. Lista de holdings/posiciones pendientes; 4. Link directo para actualizar |

---

## HISTORIAS DE USUARIO - BACKLOG (FUTURAS)

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Story | US-042: Conexión con Broker vía API | **As a** usuario de My Bling, **I want** conectar mi cuenta de broker para importar posiciones automáticamente, **So that** tenga datos actualizados sin entrada manual. | EP-08 | Low | 21 | wont-have, future | Integrations | 1. Integración con APIs de brokers; 2. Autorización OAuth; 3. Sincronización de posiciones y transacciones; 4. Actualización automática diaria; 5. Gestión de conexiones |
| Story | US-043: Cotizaciones en Tiempo Real | **As a** usuario de My Bling, **I want** que las cotizaciones se actualicen automáticamente, **So that** vea valores de mercado actuales. | EP-05 | Low | 13 | wont-have, future | Valuations | 1. Integración con API de cotizaciones; 2. Actualización configurable; 3. Indicador de última actualización; 4. Source marcado como "API"; 5. Fallback a último precio |
| Story | US-044: Gestión de Carteras Múltiples | **As a** usuario de My Bling, **I want** poder crear múltiples carteras, **So that** separe mis finanzas personales de las de inversión o familiares. | EP-02 | Low | 13 | wont-have, future | Holdings | 1. Creación de portfolios separados; 2. Vista consolidada; 3. Navegación rápida; 4. Holdings asignados a portfolio; 5. Dashboard por portfolio |
| Story | US-045: Presupuesto Mensual | **As a** usuario de My Bling, **I want** establecer un presupuesto mensual por categorías, **So that** controle mis gastos y mejore mis hábitos financieros. | EP-10 | Low | 13 | wont-have, future | Goals | 1. Categorías personalizables; 2. Asignación de presupuesto; 3. Tracking gasto vs presupuesto; 4. Alertas al acercarse al límite; 5. Análisis de tendencia |
| Story | US-046: Cartera Compartida | **As a** usuario de My Bling, **I want** compartir una cartera con mi pareja o familia, **So that** gestione finanzas conjuntas de forma colaborativa. | EP-02 | Low | 13 | wont-have, future | Holdings | 1. Invitación por email; 2. Permisos: Visualización, Edición, Admin; 3. Actividad de colaboradores visible; 4. Gestión de accesos |

---

## REQUISITOS NO FUNCIONALES (TASKS)

| Issue Type | Summary | Description | Epic Link | Priority | Story Points | Labels | Component | Acceptance Criteria |
|------------|---------|-------------|-----------|----------|--------------|--------|-----------|---------------------|
| Task | RNF-001: Rendimiento | La aplicación debe cargar el dashboard principal en menos de 2 segundos en conexiones 4G. | EP-12 | Highest | 5 | mvp, non-functional | Performance | 1. First Contentful Paint < 1s; 2. Time to Interactive < 2s; 3. Lighthouse Performance Score > 90; 4. Bundle size < 500KB |
| Task | RNF-002: Seguridad | Todos los datos financieros deben transmitirse y almacenarse de forma segura, cumpliendo con GDPR. | EP-06 | Highest | 8 | mvp, non-functional | Security | 1. HTTPS obligatorio; 2. JWT tokens; 3. Contraseñas hasheadas con bcrypt; 4. Row Level Security; 5. Exportar/eliminar datos (GDPR); 6. No venta de datos |
| Task | RNF-003: Disponibilidad | La aplicación debe tener una disponibilidad del 99.9%. | EP-06 | High | 3 | non-functional | Infrastructure | 1. Hosting con SLA 99.9%; 2. Monitorización de uptime; 3. Alertas ante caídas; 4. Plan de disaster recovery |
| Task | RNF-004: Usabilidad | Un usuario nuevo debe poder añadir su primer holding en menos de 2 minutos sin tutorial. | EP-12 | Highest | 5 | mvp, non-functional | UI/UX | 1. UI intuitiva; 2. Tooltips en campos complejos; 3. Mensajes de error claros; 4. Confirmaciones visuales; 5. Accesibilidad WCAG 2.1 AA |
| Task | RNF-005: Escalabilidad | La arquitectura debe soportar hasta 10,000 usuarios concurrentes sin degradación. | EP-06 | High | 8 | non-functional | Infrastructure | 1. Arquitectura serverless/auto-scaling; 2. CDN para assets; 3. Queries optimizadas; 4. Paginación |

---

## RESUMEN DE PUNTOS POR FASE

### MVP (MUST HAVE)
| ID | Summary | Points |
|----|---------|--------|
| US-001 | Dashboard Principal | 8 |
| US-002 | Gráfico de Distribución | 5 |
| US-003 | Top Holdings | 3 |
| US-006 | Lista de Holdings | 5 |
| US-007 | Crear Holding | 5 |
| US-008 | Editar Holding | 3 |
| US-009 | Eliminar Holding | 3 |
| US-011 | Lista de Posiciones | 5 |
| US-012 | Crear Posición | 5 |
| US-013 | Editar Posición | 2 |
| US-014 | Eliminar Posición | 2 |
| US-015 | Lista Transacciones Holdings | 5 |
| US-016 | Crear Transacción Holding | 5 |
| US-017 | Lista Transacciones Posiciones | 5 |
| US-018 | Crear Transacción Posición | 5 |
| US-021 | Registro de Usuario | 5 |
| US-022 | Login | 5 |
| US-023 | Recuperar Contraseña | 3 |
| US-024 | Logout | 1 |
| US-025 | Diseño Responsive | 8 |
| **TOTAL MVP** | | **88 pts** |

### SHOULD HAVE
| ID | Summary | Points |
|----|---------|--------|
| US-004 | Gráfico de Tendencia | 8 |
| US-005 | Transacciones Recientes | 3 |
| US-010 | Detalle de Holding | 8 |
| US-019 | Editar Transacción | 3 |
| US-020 | Eliminar Transacción | 2 |
| US-026 | Tema Oscuro/Claro | 5 |
| US-027 | Valoración Manual | 5 |
| US-028 | Historial Valoraciones | 8 |
| US-029 | Snapshot Diario | 8 |
| US-030 | Moneda Base | 3 |
| US-032 | Importar Holdings CSV | 13 |
| US-034 | Exportar a CSV | 5 |
| **TOTAL SHOULD** | | **71 pts** |

### COULD HAVE
| ID | Summary | Points |
|----|---------|--------|
| US-031 | Tipos de Cambio Automáticos | 8 |
| US-033 | Importar Transacciones CSV | 13 |
| US-035 | Informe de Rendimiento | 13 |
| US-036 | Análisis Diversificación | 13 |
| US-037 | P/L Realizado vs No Realizado | 8 |
| US-038 | Crear Meta Financiera | 8 |
| US-039 | Dashboard de Metas | 5 |
| US-040 | Alertas Cambio Significativo | 8 |
| US-041 | Recordatorio Valoración | 5 |
| **TOTAL COULD** | | **81 pts** |

### WON'T HAVE (This Version)
| ID | Summary | Points |
|----|---------|--------|
| US-042 | Conexión con Broker vía API | 21 |
| US-043 | Cotizaciones en Tiempo Real | 13 |
| US-044 | Gestión de Carteras Múltiples | 13 |
| US-045 | Presupuesto Mensual | 13 |
| US-046 | Cartera Compartida | 13 |
| **TOTAL FUTURE** | | **73 pts** |

---

## VELOCIDAD Y PLANIFICACIÓN

Asumiendo una velocidad de equipo de ~20-25 puntos por sprint (2 semanas):

| Fase | Puntos | Sprints Estimados |
|------|--------|-------------------|
| MVP | 88 | 4 sprints (8 semanas) |
| Phase 2 (Should Have) | 71 | 3 sprints (6 semanas) |
| Phase 3 (Could Have) | 81 | 3-4 sprints (6-8 semanas) |
| **Total v1.0** | **240** | **~10-11 sprints** |

---

*Documento generado el 2025-12-08*  
*Formato: Jira CSV Import Compatible*  
*Versión: 1.0*
