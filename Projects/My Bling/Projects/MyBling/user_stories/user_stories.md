# Historias de Usuario - My Bling Portfolio Manager

**Versión**: 1.0  
**Fecha**: 2025-12-08  
**Autor**: Analista de Negocios Financiero / Product Owner

---

## Índice de Épicas

1. [Dashboard y Visión General](#epic-1-dashboard-y-visión-general)
2. [Gestión de Holdings](#epic-2-gestión-de-holdings)
3. [Gestión de Posiciones](#epic-3-gestión-de-posiciones)
4. [Gestión de Transacciones](#epic-4-gestión-de-transacciones)
5. [Valoraciones y Seguimiento](#epic-5-valoraciones-y-seguimiento)
6. [Análisis y Reportes](#epic-6-análisis-y-reportes)
7. [Autenticación y Seguridad](#epic-7-autenticación-y-seguridad)
8. [Configuración y Preferencias](#epic-8-configuración-y-preferencias)
9. [Importación y Exportación de Datos](#epic-9-importación-y-exportación-de-datos)
10. [Experiencia de Usuario y Accesibilidad](#epic-10-experiencia-de-usuario-y-accesibilidad)

---

## EPIC 1: Dashboard y Visión General

### US-001: Visualizar Patrimonio Neto Total
**Como** usuario de My Bling  
**Quiero** ver mi patrimonio neto total en el dashboard principal  
**Para** conocer instantáneamente mi situación financiera global

**Criterios de Aceptación:**
- [ ] El patrimonio neto se muestra prominentemente en la parte superior del dashboard
- [ ] El valor se calcula como: Total Activos - Total Pasivos
- [ ] Se muestra en la moneda base configurada por el usuario
- [ ] El valor se actualiza automáticamente cuando cambian las valoraciones
- [ ] Se incluye indicador visual de tendencia (positivo/negativo) vs día anterior

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Dashboard

---

### US-002: Ver Distribución de Activos por Categoría
**Como** usuario de My Bling  
**Quiero** ver un gráfico de distribución de mis activos por categoría (Cash, Investment, Debt)  
**Para** entender mi diversificación y asignación de activos

**Criterios de Aceptación:**
- [ ] Gráfico circular (pie chart) muestra distribución por Level (investment, cash, debt)
- [ ] Cada categoría muestra valor absoluto y porcentaje
- [ ] Los colores son consistentes y distinguibles
- [ ] Al hacer click/hover se muestra detalle de la categoría
- [ ] Opción de ver distribución por Class (segundo nivel de detalle)

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Dashboard

---

### US-003: Ver Resumen de Cambios Diarios
**Como** usuario de My Bling  
**Quiero** ver el cambio de mi patrimonio respecto al día anterior  
**Para** monitorear el rendimiento diario de mis inversiones

**Criterios de Aceptación:**
- [ ] Se muestra el cambio absoluto (€/$ amount)
- [ ] Se muestra el cambio porcentual (%)
- [ ] Código de colores: verde para positivo, rojo para negativo
- [ ] Datos provienen de Daily_Portfolio_Snapshots.change_1d

**Prioridad:** Must Have  
**Story Points:** 2  
**Componente:** Dashboard

---

### US-004: Ver Rendimiento YTD (Year-to-Date)
**Como** usuario de My Bling  
**Quiero** ver el rendimiento acumulado de mi portfolio desde inicio de año  
**Para** evaluar el progreso anual de mis inversiones

**Criterios de Aceptación:**
- [ ] Se muestra change_ytd (valor absoluto)
- [ ] Se muestra change_ytd_pct (porcentaje)
- [ ] Comparación visual con benchmark (opcional, nice to have)
- [ ] Se recalcula automáticamente con cada actualización

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** Dashboard

---

### US-005: Ver Lista de Holdings Principales
**Como** usuario de My Bling  
**Quiero** ver una lista resumida de mis holdings principales en el dashboard  
**Para** tener una visión rápida de mis activos más importantes

**Criterios de Aceptación:**
- [ ] Top 5-10 holdings por valor mostrados
- [ ] Cada holding muestra: nombre, tipo, valor actual, cambio diario
- [ ] Ordenados por valor descendente
- [ ] Link rápido para ver detalle completo del holding

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** Dashboard

---

### US-006: Ver Contadores de Portfolio
**Como** usuario de My Bling  
**Quiero** ver estadísticas rápidas como número de holdings y posiciones  
**Para** tener contexto sobre la complejidad de mi portfolio

**Criterios de Aceptación:**
- [ ] Contador de holdings activos (holdings_count)
- [ ] Contador de posiciones activas (positions_count)
- [ ] Desglose por categoría disponible al expandir

**Prioridad:** Could Have  
**Story Points:** 2  
**Componente:** Dashboard

---

## EPIC 2: Gestión de Holdings

### US-007: Crear Nuevo Holding
**Como** usuario de My Bling  
**Quiero** poder crear un nuevo holding (cuenta, inversión, deuda)  
**Para** agregar nuevos activos o pasivos a mi portfolio

**Criterios de Aceptación:**
- [ ] Formulario con campos: Name, Level, Class, Type, Holding_currency, Notes
- [ ] Validación de campos obligatorios
- [ ] Dropdown jerárquico para Level > Class > Type
- [ ] Selector de moneda con códigos ISO 4217
- [ ] ID único generado automáticamente (HLD_XXX)
- [ ] Confirmación visual de creación exitosa

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Holdings

---

### US-008: Editar Holding Existente
**Como** usuario de My Bling  
**Quiero** poder modificar los datos de un holding existente  
**Para** corregir errores o actualizar información

**Criterios de Aceptación:**
- [ ] Acceso desde lista de holdings o detalle del holding
- [ ] Todos los campos editables excepto Holding_id
- [ ] Validación de integridad al cambiar Level/Class/Type
- [ ] Historial de modificaciones (nice to have)
- [ ] Confirmación antes de guardar cambios

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Holdings

---

### US-009: Eliminar Holding
**Como** usuario de My Bling  
**Quiero** poder eliminar un holding de mi portfolio  
**Para** remover activos que ya no poseo

**Criterios de Aceptación:**
- [ ] Confirmación doble antes de eliminar (modal de confirmación)
- [ ] Advertencia si el holding tiene posiciones o transacciones asociadas
- [ ] Opción de archivar vs eliminar permanentemente
- [ ] Cascada: eliminar o reasignar posiciones hijas
- [ ] Log de eliminación para auditoría

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Holdings

---

### US-010: Listar Todos los Holdings
**Como** usuario de My Bling  
**Quiero** ver una lista completa de todos mis holdings  
**Para** tener visibilidad de todos mis activos y pasivos

**Criterios de Aceptación:**
- [ ] Vista de tabla con columnas: Name, Level, Class, Type, Valor Actual, Moneda
- [ ] Filtros por Level (investment/cash/debt)
- [ ] Filtros por Class y Type
- [ ] Ordenación por cualquier columna
- [ ] Búsqueda por nombre
- [ ] Paginación si hay muchos registros

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Holdings

---

### US-011: Ver Detalle de Holding
**Como** usuario de My Bling  
**Quiero** ver toda la información detallada de un holding específico  
**Para** analizar en profundidad ese activo o pasivo

**Criterios de Aceptación:**
- [ ] Todos los campos del holding visibles
- [ ] Valor actual (última valoración)
- [ ] Lista de posiciones asociadas (si aplica)
- [ ] Historial de transacciones del holding
- [ ] Gráfico de evolución del valor
- [ ] Rendimiento (unrealized PnL)

**Prioridad:** Must Have  
**Story Points:** 8  
**Componente:** Holdings

---

### US-012: Filtrar Holdings por Tipo de Activo
**Como** usuario de My Bling  
**Quiero** filtrar mis holdings por tipo (Real Estate, Crypto, etc.)  
**Para** analizar segmentos específicos de mi portfolio

**Criterios de Aceptación:**
- [ ] Filtro multinivel: Level > Class > Type
- [ ] Filtros combinables (ej: investment + crypto)
- [ ] Contador de resultados filtrados
- [ ] Persistencia de filtros durante la sesión

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** Holdings

---

## EPIC 3: Gestión de Posiciones

### US-013: Crear Nueva Posición
**Como** usuario de My Bling  
**Quiero** agregar una posición (ej: acciones) dentro de un holding  
**Para** registrar inversiones específicas dentro de una cuenta

**Criterios de Aceptación:**
- [ ] Selector de holding padre
- [ ] Campos: Position name, Ticker, Currency
- [ ] Validación de ticker (formato válido)
- [ ] ID único generado automáticamente (POS_XXX)
- [ ] Auto-completado de tickers conocidos (nice to have)

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Positions

---

### US-014: Editar Posición Existente
**Como** usuario de My Bling  
**Quiero** modificar los datos de una posición  
**Para** corregir información o actualizar detalles

**Criterios de Aceptación:**
- [ ] Editar: Position name, Ticker, Currency
- [ ] No editable: Position_id, Holding_id
- [ ] Validación de cambios
- [ ] Confirmación de guardado

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Positions

---

### US-015: Eliminar Posición
**Como** usuario de My Bling  
**Quiero** eliminar una posición de mi portfolio  
**Para** remover inversiones vendidas completamente

**Criterios de Aceptación:**
- [ ] Confirmación de eliminación
- [ ] Advertencia si hay transacciones asociadas
- [ ] Opción de marcar como "cerrada" vs eliminar
- [ ] Mantener historial de transacciones para reporting

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Positions

---

### US-016: Listar Posiciones de un Holding
**Como** usuario de My Bling  
**Quiero** ver todas las posiciones dentro de un holding  
**Para** analizar la composición de esa inversión

**Criterios de Aceptación:**
- [ ] Tabla con: Ticker, Name, Units, Current Price, Value, PnL%
- [ ] Ordenación por valor o rendimiento
- [ ] Totales agregados
- [ ] Acceso rápido al detalle de cada posición

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Positions

---

### US-017: Ver Detalle de Posición
**Como** usuario de My Bling  
**Quiero** ver información detallada de una posición específica  
**Para** analizar el rendimiento de esa inversión

**Criterios de Aceptación:**
- [ ] Datos básicos: Ticker, Name, Currency
- [ ] Datos de valoración: Units, Price, Value, Cost Basis
- [ ] PnL: Unrealized PnL, %
- [ ] Historial de transacciones (compras/ventas)
- [ ] Gráfico de evolución del precio
- [ ] Cambios diarios (change_1d, change_1d_pct)

**Prioridad:** Must Have  
**Story Points:** 8  
**Componente:** Positions

---

### US-018: Ver Todas las Posiciones del Portfolio
**Como** usuario de My Bling  
**Quiero** ver una lista consolidada de todas mis posiciones  
**Para** tener una visión global de todas mis inversiones en valores

**Criterios de Aceptación:**
- [ ] Vista de tabla con todas las posiciones
- [ ] Agrupación por Holding opcional
- [ ] Filtros por ticker, moneda
- [ ] Ordenación por valor, rendimiento, nombre
- [ ] Totales consolidados

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Positions

---

## EPIC 4: Gestión de Transacciones

### US-019: Registrar Transacción de Holding
**Como** usuario de My Bling  
**Quiero** registrar depósitos, retiros, ingresos o gastos en un holding  
**Para** mantener un historial preciso de movimientos

**Criterios de Aceptación:**
- [ ] Tipos: DEPOSIT, WITHDRAWAL, INCOME, EXPENSE
- [ ] Campos: Date, Type, Amount, Currency, Notes
- [ ] Selector de holding
- [ ] Validación de fechas y montos
- [ ] Actualización automática del saldo (si aplica)

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Transactions

---

### US-020: Registrar Transacción de Posición (Compra)
**Como** usuario de My Bling  
**Quiero** registrar una compra de valores en una posición  
**Para** mantener el historial de adquisiciones y calcular cost basis

**Criterios de Aceptación:**
- [ ] Tipo: BUY
- [ ] Campos: Date, Units, Price per unit, Amount, Currency, Notes
- [ ] Cálculo automático: Amount = Units × Price per unit
- [ ] Actualización del cost_basis de la posición
- [ ] Actualización de units totales

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Transactions

---

### US-021: Registrar Transacción de Posición (Venta)
**Como** usuario de My Bling  
**Quiero** registrar una venta de valores  
**Para** calcular ganancias/pérdidas realizadas

**Criterios de Aceptación:**
- [ ] Tipo: SELL
- [ ] Validación: units a vender <= units disponibles
- [ ] Cálculo de P&L realizado (FIFO o promedio)
- [ ] Reducción de units y ajuste de cost_basis
- [ ] Registro de ganancia/pérdida realizada

**Prioridad:** Must Have  
**Story Points:** 8  
**Componente:** Transactions

---

### US-022: Registrar Dividendo o Ingreso
**Como** usuario de My Bling  
**Quiero** registrar dividendos recibidos en una posición  
**Para** trackear ingresos pasivos de mis inversiones

**Criterios de Aceptación:**
- [ ] Tipo: INCOME
- [ ] Campos: Date, Amount, Currency, Notes
- [ ] No afecta units ni price_per_unit
- [ ] Categorización: dividendo, interés, distribución

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** Transactions

---

### US-023: Registrar Acción Corporativa
**Como** usuario de My Bling  
**Quiero** registrar splits, mergers u otras acciones corporativas  
**Para** mantener precision en units y precios históricos

**Criterios de Aceptación:**
- [ ] Tipo: CORP.ACTION
- [ ] Subtipos: Stock Split, Reverse Split, Merger, Spinoff
- [ ] Ajuste automático de units para splits
- [ ] Ajuste de precio histórico
- [ ] Notes para documentar el evento

**Prioridad:** Could Have  
**Story Points:** 8  
**Componente:** Transactions

---

### US-024: Listar Transacciones
**Como** usuario de My Bling  
**Quiero** ver el historial de transacciones de un holding o posición  
**Para** revisar los movimientos realizados

**Criterios de Aceptación:**
- [ ] Tabla cronológica (más reciente primero)
- [ ] Filtros: por tipo, por fecha, por monto
- [ ] Vista por holding o por posición
- [ ] Exportación a CSV

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Transactions

---

### US-025: Editar Transacción
**Como** usuario de My Bling  
**Quiero** poder corregir una transacción errónea  
**Para** mantener la precisión de mis registros

**Criterios de Aceptación:**
- [ ] Todos los campos editables excepto IDs
- [ ] Recálculo de afectados (cost_basis, units)
- [ ] Audit log del cambio
- [ ] Confirmación de impacto antes de guardar

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Transactions

---

### US-026: Eliminar Transacción
**Como** usuario de My Bling  
**Quiero** eliminar una transacción registrada por error  
**Para** corregir errores de entrada

**Criterios de Aceptación:**
- [ ] Confirmación de eliminación
- [ ] Recálculo inverso de afectados
- [ ] Audit log de eliminación
- [ ] Advertencia de impacto en valoraciones

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Transactions

---

## EPIC 5: Valoraciones y Seguimiento

### US-027: Actualizar Valoración Manual de Holding
**Como** usuario de My Bling  
**Quiero** actualizar manualmente el valor de un holding  
**Para** reflejar el valor actual de activos no cotizados

**Criterios de Aceptación:**
- [ ] Input de valor actual
- [ ] Fecha de valoración
- [ ] Source = MANUAL
- [ ] Cálculo automático de change_1d vs valoración anterior
- [ ] Cálculo de unrealized_pnl si hay cost_basis

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Valuations

---

### US-028: Ver Historial de Valoraciones
**Como** usuario de My Bling  
**Quiero** ver el historial de valoraciones de un holding o posición  
**Para** analizar la evolución del valor en el tiempo

**Criterios de Aceptación:**
- [ ] Lista cronológica de valoraciones
- [ ] Columnas: Date, Value, Change, Change%, PnL
- [ ] Gráfico de línea temporal
- [ ] Filtro por rango de fechas

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Valuations

---

### US-029: Obtener Cotizaciones Automáticas
**Como** usuario de My Bling  
**Quiero** que las cotizaciones de acciones se actualicen automáticamente  
**Para** no tener que ingresar precios manualmente

**Criterios de Aceptación:**
- [ ] Integración con API de cotizaciones (Alpha Vantage, Yahoo Finance)
- [ ] Actualización diaria automática
- [ ] Source = API en valoraciones
- [ ] Fallback a última cotización conocida si hay error
- [ ] Indicador de última actualización

**Prioridad:** Nice to Have  
**Story Points:** 13  
**Componente:** Valuations

---

### US-030: Ver Snapshot Diario del Portfolio
**Como** usuario de My Bling  
**Quiero** ver el resumen agregado de mi portfolio para una fecha específica  
**Para** analizar mi situación financiera en un momento dado

**Criterios de Aceptación:**
- [ ] Selector de fecha
- [ ] Mostrar: total_assets, total_liabilities, net_worth
- [ ] Desglose: investment_value, cash_value, debt_value
- [ ] Cambios: 1d, MTD, YTD
- [ ] Contadores: holdings_count, positions_count

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Valuations

---

### US-031: Generar Snapshot Automático
**Como** sistema  
**Quiero** generar un snapshot diario del portfolio automáticamente  
**Para** mantener el historial de evolución patrimonial

**Criterios de Aceptación:**
- [ ] Job diario que agrega valoraciones
- [ ] Un registro por día en Daily_Portfolio_Snapshots
- [ ] Cálculo de todos los campos derivados
- [ ] Manejo de días sin cambios (copiar anterior)

**Prioridad:** Should Have  
**Story Points:** 8  
**Componente:** System

---

## EPIC 6: Análisis y Reportes

### US-032: Ver Gráfico de Evolución del Patrimonio
**Como** usuario de My Bling  
**Quiero** ver un gráfico de línea con la evolución de mi patrimonio neto  
**Para** visualizar tendencias a largo plazo

**Criterios de Aceptación:**
- [ ] Gráfico de línea temporal
- [ ] Rangos: 1M, 3M, 6M, 1Y, YTD, All
- [ ] Tooltips con valores exactos
- [ ] Líneas para activos, pasivos y neto
- [ ] Zoom y pan en el gráfico

**Prioridad:** Must Have  
**Story Points:** 8  
**Componente:** Reports

---

### US-033: Ver Rendimiento por Categoría de Activo
**Como** usuario de My Bling  
**Quiero** comparar el rendimiento de diferentes categorías de activos  
**Para** identificar qué tipos de inversiones funcionan mejor

**Criterios de Aceptación:**
- [ ] Tabla comparativa por Level/Class
- [ ] Métricas: Valor, % Portfolio, Rendimiento 1D, YTD
- [ ] Gráfico de barras comparativo
- [ ] Ordenación por rendimiento

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Reports

---

### US-034: Ver Top Gainers y Losers
**Como** usuario de My Bling  
**Quiero** ver las posiciones con mejor y peor rendimiento  
**Para** identificar rápidamente éxitos y problemas

**Criterios de Aceptación:**
- [ ] Top 5 gainers por % y por valor absoluto
- [ ] Top 5 losers por % y por valor absoluto
- [ ] Período seleccionable: 1D, 1W, 1M, YTD
- [ ] Link al detalle de cada posición

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Reports

---

### US-035: Generar Reporte de Posición Consolidada
**Como** usuario de My Bling  
**Quiero** generar un reporte con todas mis posiciones y rendimientos  
**Para** tener un documento formal de mi portfolio

**Criterios de Aceptación:**
- [ ] Formato PDF o HTML
- [ ] Incluye: resumen ejecutivo, lista de holdings, posiciones, rendimientos
- [ ] Gráficos de distribución
- [ ] Fecha del reporte
- [ ] Descargable o imprimible

**Prioridad:** Could Have  
**Story Points:** 13  
**Componente:** Reports

---

### US-036: Ver Análisis de Diversificación
**Como** usuario de My Bling  
**Quiero** analizar la diversificación de mi portfolio  
**Para** evaluar y reducir el riesgo de concentración

**Criterios de Aceptación:**
- [ ] Distribución por moneda
- [ ] Distribución por sector/clase
- [ ] Distribución geográfica (si hay datos)
- [ ] Alertas de sobre-concentración
- [ ] Comparación con allocation ideal (opcional)

**Prioridad:** Could Have  
**Story Points:** 8  
**Componente:** Reports

---

### US-037: Ver P&L Realizado vs No Realizado
**Como** usuario de My Bling  
**Quiero** ver mis ganancias/pérdidas realizadas vs no realizadas  
**Para** entender mi rendimiento real y potencial

**Criterios de Aceptación:**
- [ ] Tabla con unrealized_pnl por posición
- [ ] Suma total de PnL no realizado
- [ ] Historial de PnL realizado (de ventas)
- [ ] Desglose por período (YTD, año anterior)

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Reports

---

## EPIC 7: Autenticación y Seguridad

### US-038: Registrar Nueva Cuenta
**Como** nuevo usuario  
**Quiero** crear una cuenta en My Bling  
**Para** comenzar a trackear mi portfolio

**Criterios de Aceptación:**
- [ ] Registro con email y contraseña
- [ ] Validación de email único
- [ ] Requisitos de contraseña segura
- [ ] Email de verificación
- [ ] Opción de registro con Google/Social

**Prioridad:** Must Have  
**Story Points:** 5  
**Componente:** Auth

---

### US-039: Iniciar Sesión
**Como** usuario registrado  
**Quiero** iniciar sesión en mi cuenta  
**Para** acceder a mis datos de portfolio

**Criterios de Aceptación:**
- [ ] Login con email/password
- [ ] Opción "Recordarme"
- [ ] Login con Google/Social
- [ ] Mensajes de error seguros (no revelar si email existe)
- [ ] Límite de intentos fallidos

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Auth

---

### US-040: Cerrar Sesión
**Como** usuario autenticado  
**Quiero** cerrar mi sesión  
**Para** proteger mi información en dispositivos compartidos

**Criterios de Aceptación:**
- [ ] Botón de logout visible
- [ ] Limpieza de tokens/sesión
- [ ] Redirección a página de login
- [ ] Opción de cerrar todas las sesiones

**Prioridad:** Must Have  
**Story Points:** 1  
**Componente:** Auth

---

### US-041: Recuperar Contraseña
**Como** usuario que olvidó su contraseña  
**Quiero** poder resetear mi contraseña  
**Para** recuperar acceso a mi cuenta

**Criterios de Aceptación:**
- [ ] Flujo de "Olvidé mi contraseña"
- [ ] Email con link de reseteo (tiempo limitado)
- [ ] Formulario de nueva contraseña
- [ ] Confirmación de cambio exitoso

**Prioridad:** Must Have  
**Story Points:** 3  
**Componente:** Auth

---

### US-042: Habilitar Autenticación de Dos Factores
**Como** usuario consciente de la seguridad  
**Quiero** habilitar 2FA en mi cuenta  
**Para** añadir una capa extra de protección

**Criterios de Aceptación:**
- [ ] Opción en configuración de seguridad
- [ ] Soporte TOTP (Google Authenticator, etc.)
- [ ] Códigos de respaldo
- [ ] Requerido en cada login

**Prioridad:** Nice to Have  
**Story Points:** 8  
**Componente:** Auth

---

### US-043: Ver Historial de Sesiones
**Como** usuario de My Bling  
**Quiero** ver el historial de inicios de sesión  
**Para** detectar accesos no autorizados

**Criterios de Aceptación:**
- [ ] Lista de sesiones activas
- [ ] Dispositivo, IP, fecha de cada sesión
- [ ] Opción de cerrar sesiones remotas
- [ ] Alertas de nuevo dispositivo

**Prioridad:** Nice to Have  
**Story Points:** 5  
**Componente:** Auth

---

## EPIC 8: Configuración y Preferencias

### US-044: Seleccionar Moneda Base
**Como** usuario de My Bling  
**Quiero** configurar mi moneda base para el portfolio  
**Para** ver todos los valores consolidados en una moneda

**Criterios de Aceptación:**
- [ ] Selector de moneda (EUR, USD, GBP, etc.)
- [ ] Conversión automática de otras monedas
- [ ] Tasas de cambio actualizadas
- [ ] Indicador de moneda en todos los valores

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Settings

---

### US-045: Cambiar Tema de la Aplicación
**Como** usuario de My Bling  
**Quiero** elegir entre tema claro y oscuro  
**Para** usar la aplicación según mi preferencia visual

**Criterios de Aceptación:**
- [ ] Toggle claro/oscuro
- [ ] Opción "Seguir sistema"
- [ ] Persistencia de preferencia
- [ ] Transición suave entre temas

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** Settings

---

### US-046: Configurar Formato de Fecha
**Como** usuario de My Bling  
**Quiero** elegir el formato de fecha preferido  
**Para** ver las fechas en un formato familiar

**Criterios de Aceptación:**
- [ ] Opciones: dd/mm/yyyy, mm/dd/yyyy, yyyy-mm-dd
- [ ] Aplicar a toda la aplicación
- [ ] Persistencia de preferencia

**Prioridad:** Could Have  
**Story Points:** 2  
**Componente:** Settings

---

### US-047: Configurar Formato de Números
**Como** usuario de My Bling  
**Quiero** elegir el formato de números (separadores)  
**Para** ver los valores en un formato familiar

**Criterios de Aceptación:**
- [ ] Separador de miles (. o ,)
- [ ] Separador decimal (. o ,)
- [ ] Número de decimales para valores
- [ ] Previsualización del formato

**Prioridad:** Could Have  
**Story Points:** 2  
**Componente:** Settings

---

### US-048: Gestionar Notificaciones
**Como** usuario de My Bling  
**Quiero** configurar qué notificaciones recibir  
**Para** estar informado sin ser molestado

**Criterios de Aceptación:**
- [ ] Email: cambios significativos del portfolio
- [ ] Email: resumen semanal/mensual
- [ ] Push notifications (si PWA)
- [ ] Opción de desactivar todas

**Prioridad:** Nice to Have  
**Story Points:** 5  
**Componente:** Settings

---

## EPIC 9: Importación y Exportación de Datos

### US-049: Importar Datos desde CSV
**Como** usuario de My Bling  
**Quiero** importar mis holdings desde un archivo CSV  
**Para** migrar datos de spreadsheets sin reingreso manual

**Criterios de Aceptación:**
- [ ] Template CSV descargable
- [ ] Upload de archivo
- [ ] Preview de datos a importar
- [ ] Mapeo de columnas si no coinciden
- [ ] Validación con errores detallados
- [ ] Confirmación antes de import final

**Prioridad:** Should Have  
**Story Points:** 13  
**Componente:** Import/Export

---

### US-050: Importar Transacciones desde CSV
**Como** usuario de My Bling  
**Quiero** importar transacciones históricas desde CSV  
**Para** no tener que reingresar todo mi historial

**Criterios de Aceptación:**
- [ ] Template específico para transacciones
- [ ] Vincular a holdings/posiciones existentes
- [ ] Validación de consistencia
- [ ] Modo "dry run" para preview

**Prioridad:** Could Have  
**Story Points:** 13  
**Componente:** Import/Export

---

### US-051: Exportar Portfolio a CSV
**Como** usuario de My Bling  
**Quiero** exportar mis datos de portfolio a CSV  
**Para** tener backups o usar en otras herramientas

**Criterios de Aceptación:**
- [ ] Exportar holdings, posiciones, transacciones
- [ ] Selección de qué entidades exportar
- [ ] Exportar valoraciones históricas
- [ ] Formato compatible con reimportación

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** Import/Export

---

### US-052: Exportar Datos GDPR
**Como** usuario de My Bling  
**Quiero** descargar todos mis datos personales  
**Para** cumplir con mi derecho de portabilidad GDPR

**Criterios de Aceptación:**
- [ ] Botón "Descargar mis datos"
- [ ] Incluye todos los datos del usuario
- [ ] Formato legible (JSON o CSV)
- [ ] Entrega por email seguro o descarga directa

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** GDPR

---

### US-053: Eliminar Cuenta y Datos
**Como** usuario de My Bling  
**Quiero** poder eliminar mi cuenta y todos mis datos  
**Para** ejercer mi derecho al olvido GDPR

**Criterios de Aceptación:**
- [ ] Flujo de confirmación múltiple
- [ ] Opción de exportar antes de eliminar
- [ ] Eliminación completa e irreversible
- [ ] Confirmación por email
- [ ] Período de gracia opcional (30 días)

**Prioridad:** Should Have  
**Story Points:** 5  
**Componente:** GDPR

---

## EPIC 10: Experiencia de Usuario y Accesibilidad

### US-054: Usar Aplicación en Móvil
**Como** usuario de My Bling  
**Quiero** usar la aplicación cómodamente en mi smartphone  
**Para** revisar mi portfolio en cualquier momento

**Criterios de Aceptación:**
- [ ] Diseño responsive para pantallas pequeñas
- [ ] Navegación táctil optimizada
- [ ] Menú hamburguesa o navegación inferior
- [ ] Todas las funciones accesibles
- [ ] Carga rápida en 4G (<1.5s)

**Prioridad:** Must Have  
**Story Points:** 8  
**Componente:** UX

---

### US-055: Agregar Holding Rápidamente desde Móvil
**Como** usuario móvil de My Bling  
**Quiero** agregar un holding con mínimos clicks  
**Para** registrar activos rápidamente

**Criterios de Aceptación:**
- [ ] FAB (Floating Action Button) visible
- [ ] Formulario simplificado para móvil
- [ ] Teclado numérico para valores
- [ ] Feedback háptico de confirmación

**Prioridad:** Should Have  
**Story Points:** 3  
**Componente:** UX

---

### US-056: Ver Dashboard Simplificado
**Como** usuario casual  
**Quiero** una vista simplificada del dashboard  
**Para** ver lo esencial sin sobrecarga de información

**Criterios de Aceptación:**
- [ ] Toggle entre vista simple y detallada
- [ ] Vista simple: Net Worth, cambio diario, lista top 5
- [ ] Menos gráficos, más números grandes
- [ ] Persistencia de preferencia

**Prioridad:** Could Have  
**Story Points:** 3  
**Componente:** UX

---

### US-057: Recibir Onboarding Guiado
**Como** nuevo usuario de My Bling  
**Quiero** un tutorial de introducción  
**Para** aprender a usar la aplicación rápidamente

**Criterios de Aceptación:**
- [ ] Tour guiado la primera vez
- [ ] Highlights de funciones principales
- [ ] Opción de saltar
- [ ] Opción de repetir desde configuración

**Prioridad:** Could Have  
**Story Points:** 5  
**Componente:** UX

---

### US-058: Navegar con Atajos de Teclado
**Como** usuario avanzado de My Bling  
**Quiero** usar atajos de teclado  
**Para** navegar más rápidamente

**Criterios de Aceptación:**
- [ ] Atajos para acciones comunes (n=nuevo, d=dashboard, h=holdings)
- [ ] Panel de ayuda con ? mostrando atajos
- [ ] Customizable (nice to have)

**Prioridad:** Nice to Have  
**Story Points:** 5  
**Componente:** UX

---

### US-059: Usar Aplicación con Lector de Pantalla
**Como** usuario con discapacidad visual  
**Quiero** que la aplicación sea compatible con lectores de pantalla  
**Para** poder usar la app de forma autónoma

**Criterios de Aceptación:**
- [ ] Todos los elementos tienen labels apropiados
- [ ] Navegación lógica con Tab
- [ ] Anuncios de cambios dinámicos
- [ ] Imágenes con alt text
- [ ] WCAG 2.1 AA compliance

**Prioridad:** Should Have  
**Story Points:** 8  
**Componente:** Accessibility

---

### US-060: Ver Actividad Reciente
**Como** usuario de My Bling  
**Quiero** ver un feed de actividad reciente  
**Para** saber qué ha cambiado últimamente

**Criterios de Aceptación:**
- [ ] Lista cronológica de eventos
- [ ] Tipos: nuevos holdings, transacciones, cambios de valor significativos
- [ ] Filtrable por tipo de actividad
- [ ] Timestamps relativos ("hace 2 horas")

**Prioridad:** Could Have  
**Story Points:** 5  
**Componente:** UX

---

## Resumen de Priorización

| Prioridad | Cantidad | Story Points |
|-----------|----------|--------------|
| Must Have | 22 | 94 |
| Should Have | 23 | 115 |
| Could Have | 10 | 71 |
| Nice to Have | 5 | 36 |
| **Total** | **60** | **316** |

---

## Leyenda de Priorización (MoSCoW)

- **Must Have**: Imprescindible para MVP. Sin esto, el producto no es viable.
- **Should Have**: Importante pero no crítico. Incluir si hay tiempo disponible.
- **Could Have**: Deseable. Mejora la experiencia pero puede postponerse.
- **Nice to Have**: Diferenciadores futuros. Para versiones posteriores.

---

## Componentes Identificados

1. **Dashboard** - Vista principal y resumen del portfolio
2. **Holdings** - Gestión de cuentas, inversiones y deudas
3. **Positions** - Gestión de valores dentro de holdings
4. **Transactions** - Registro de movimientos financieros
5. **Valuations** - Seguimiento de valores y cotizaciones
6. **Reports** - Análisis y generación de reportes
7. **Auth** - Autenticación y seguridad de acceso
8. **Settings** - Configuración y preferencias de usuario
9. **Import/Export** - Migración y backup de datos
10. **GDPR** - Cumplimiento de protección de datos
11. **UX** - Experiencia de usuario general
12. **Accessibility** - Accesibilidad
13. **System** - Procesos automáticos del sistema
