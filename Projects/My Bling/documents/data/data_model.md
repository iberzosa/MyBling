# Modelo de Datos - Holdings

## 1. Diccionario de Datos

A continuación se describe el detalle de los campos para cada una de las entidades identificadas en el fichero de plantillas.

### 1.1. Holdings (Cartera)

Entidad principal que representa los activos o pasivos financieros (Cuentas, Inversiones, Deudas).

| Campo                      | Tipo de Dato | Obligatorio | Descripción                        | Reglas / Validaciones                                          |
| -------------------------- | ------------ | ----------- | ----------------------------------- | -------------------------------------------------------------- |
| **Holding_id**       | String       | Sí         | Identificador único del Holding.   | Debe ser único en el sistema (ej. H1, H2...). Clave Primaria. |
| **Name**             | String       | Sí         | Nombre descriptivo del Holding.     | Texto libre.                                                   |
| **Level**            | Enum         | Sí         | Categoría de nivel superior.       | Valores:`investment`, `cash`, `debt`.                    |
| **Class**            | Enum         | Sí         | Clasificación del activo/pasivo.   | Depende de `Level`. Ver sección Enumerados.                 |
| **Type**             | Enum         | Sí         | Tipo específico del activo/pasivo. | Depende de `Class`. Ver sección Enumerados.                 |
| **Holding_currency** | String(3)    | Sí         | Moneda del Holding.                 | Código ISO 4217 (ej. USD, EUR).                               |
| **Notes**            | String       | No          | Notas adicionales.                  | Texto libre.                                                   |

### 1.2. Holding Transactions (Transacciones de Cartera)

Movimientos monetarios asociados directamente a un Holding (ej. depósitos en una cuenta, pagos de hipoteca).

| Campo                | Tipo de Dato | Obligatorio | Descripción                        | Reglas / Validaciones                                         |
| -------------------- | ------------ | ----------- | ----------------------------------- | ------------------------------------------------------------- |
| **Holding_id** | String       | Sí         | Identificador del Holding asociado. | FK hacia `Holdings.Holding_id`.                             |
| **Date**       | Date         | Sí         | Fecha de la transacción.           | Formato dd/mm/yyyy.                                           |
| **Type**       | Enum         | Sí         | Tipo de movimiento.                 | Valores:`DEPOSIT`, `WITHDRAWAL`, `INCOME`, `EXPENSE`. |
| **Amount**     | Decimal      | Sí         | Importe de la transacción.         | Valor numérico.                                              |
| **Currency**   | String(3)    | Sí         | Moneda de la transacción.          | Código ISO 4217.                                             |
| **Notes**      | String       | No          | Descripción o notas.               | Texto libre.                                                  |

### 1.3. Positions (Posiciones)

Activos específicos dentro de un Holding (ej. Acciones de Apple dentro de una cuenta de inversión).

| Campo                   | Tipo de Dato | Obligatorio | Descripción                          | Reglas / Validaciones                            |
| ----------------------- | ------------ | ----------- | ------------------------------------- | ------------------------------------------------ |
| **Holding_id**    | String       | Sí         | Identificador del Holding padre.      | FK hacia `Holdings.Holding_id`.                |
| **Position_id**   | String       | Sí         | Identificador único de la posición. | Debe ser único (ej. P1, P2...). Clave Primaria. |
| **Position name** | String       | No          | Nombre de la posición.               | Texto libre.                                     |
| **Ticker**        | String       | Sí         | Símbolo bursátil o identificador.   | Ej. AAPL, TSLA.                                  |
| **Currency**      | String(3)    | Sí         | Moneda de la posición.               | Código ISO 4217.                                |

### 1.4. Position Transactions (Transacciones de Posición)

Operaciones de compra/venta o eventos corporativos sobre una posición específica.

| Campo                    | Tipo de Dato | Obligatorio | Descripción                   | Reglas / Validaciones                                           |
| ------------------------ | ------------ | ----------- | ------------------------------ | --------------------------------------------------------------- |
| **Position_id**    | String       | Sí         | Identificador de la posición. | FK hacia `Positions.Position_id`.                             |
| **Date**           | Date         | Sí         | Fecha de la operación.        | Formato dd/mm/yyyy o serial Excel.                              |
| **Type**           | Enum         | Sí         | Tipo de operación.            | Valores:`BUY`, `SELL`, `INCOME`, `CORP.ACTION`.         |
| **Units**          | Decimal      | No*         | Número de unidades.           | Requerido para BUY/SELL.                                        |
| **Price per unit** | Decimal      | No*         | Precio por unidad.             | Requerido para BUY/SELL.                                        |
| **Amount**         | Decimal      | No*         | Importe total.                 | Puede calcularse (Units * Price) o ser explícito (ej. INCOME). |
| **Currency**       | String(3)    | Sí         | Moneda de la operación.       | Código ISO 4217.                                               |
| **Notes**          | String       | No          | Notas.                         | Ej. "Dividend", "Split".                                        |

### 1.5. Valuations (Valoraciones Diarias)

Registro histórico del valor de un Holding o una Posición en una fecha determinada. Diseñado para almacenar valoraciones diarias que permitan el seguimiento de tendencias.

| Campo                | Tipo de Dato | Obligatorio | Descripción                        | Reglas / Validaciones                                                                            |
| -------------------- | ------------ | ----------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| **id**               | Serial       | Sí          | Identificador único de valoración. | Auto-incremental. Clave Primaria.                                                               |
| **entity_id**        | String       | Sí          | ID del Holding o Posición.         | **Polimórfico**: Puede referenciar a `Holdings.Holding_id` O `Positions.Position_id`.           |
| **entity_type**      | Enum         | Sí          | Tipo de entidad valorada.          | Valores: `HOLDING`, `POSITION`.                                                                 |
| **date**             | Date         | Sí          | Fecha de la valoración.            | Formato dd/mm/yyyy. Único por entity_id + date.                                                 |
| **value**            | Decimal      | Sí          | Valor total en esa fecha.          | Numérico. Valor de mercado actual.                                                              |
| **units**            | Decimal      | No          | Número de unidades poseídas.       | Solo para posiciones con unidades (ej. acciones).                                               |
| **price_per_unit**   | Decimal      | No          | Precio por unidad.                 | Solo para posiciones. Permite calcular value = units * price_per_unit.                          |
| **cost_basis**       | Decimal      | No          | Coste total de adquisición.        | Suma de todas las compras. Permite calcular ganancia/pérdida.                                   |
| **currency**         | String(3)    | Sí          | Moneda de la valoración.           | Código ISO 4217.                                                                                |
| **change_1d**        | Decimal      | No          | Cambio vs día anterior.            | Calculado: value(t) - value(t-1). Puede ser positivo o negativo.                                |
| **change_1d_pct**    | Decimal      | No          | Cambio porcentual diario.          | Calculado: ((value(t) / value(t-1)) - 1) * 100.                                                 |
| **unrealized_pnl**   | Decimal      | No          | Ganancia/Pérdida no realizada.     | Calculado: value - cost_basis.                                                                  |
| **unrealized_pnl_pct**| Decimal     | No          | % Ganancia/Pérdida no realizada.   | Calculado: ((value / cost_basis) - 1) * 100.                                                    |
| **source**           | Enum         | No          | Origen de la valoración.           | Valores: `MANUAL`, `API`, `CALCULATED`, `IMPORTED`.                                             |
| **notes**            | String       | No          | Notas.                             | Texto libre.                                                                                    |

### 1.6. Daily Portfolio Snapshots (Resumen Diario del Portfolio)

Agregación diaria del valor total del portfolio, útil para gráficos de evolución patrimonial y análisis de tendencias globales.

| Campo                   | Tipo de Dato | Obligatorio | Descripción                        | Reglas / Validaciones                                          |
| ----------------------- | ------------ | ----------- | ----------------------------------- | -------------------------------------------------------------- |
| **id**                  | Serial       | Sí          | Identificador único.               | Auto-incremental. Clave Primaria.                              |
| **date**                | Date         | Sí          | Fecha del snapshot.                | Formato dd/mm/yyyy. Único. Un registro por día.                |
| **total_assets**        | Decimal      | Sí          | Valor total de activos.            | Suma de Holdings nivel `investment` + `cash`.                  |
| **total_liabilities**   | Decimal      | Sí          | Valor total de pasivos.            | Suma de Holdings nivel `debt`.                                 |
| **net_worth**           | Decimal      | Sí          | Patrimonio neto.                   | Calculado: total_assets - total_liabilities.                   |
| **investment_value**    | Decimal      | No          | Valor de inversiones.              | Suma de Holdings nivel `investment`.                           |
| **cash_value**          | Decimal      | No          | Valor de efectivo.                 | Suma de Holdings nivel `cash`.                                 |
| **debt_value**          | Decimal      | No          | Valor de deudas.                   | Suma de Holdings nivel `debt` (valor absoluto).                |
| **change_1d**           | Decimal      | No          | Cambio vs día anterior.            | net_worth(t) - net_worth(t-1).                                 |
| **change_1d_pct**       | Decimal      | No          | Cambio % vs día anterior.          | ((net_worth(t) / net_worth(t-1)) - 1) * 100.                   |
| **change_mtd**          | Decimal      | No          | Cambio desde inicio del mes.       | net_worth(t) - net_worth(primer día del mes).                  |
| **change_ytd**          | Decimal      | No          | Cambio desde inicio del año.       | net_worth(t) - net_worth(1 de enero).                          |
| **change_ytd_pct**      | Decimal      | No          | Cambio % YTD.                      | Rendimiento acumulado del año.                                 |
| **base_currency**       | String(3)    | Sí          | Moneda base del portfolio.         | Código ISO 4217. Moneda en la que se consolidan valores.       |
| **holdings_count**      | Integer      | No          | Número de holdings activos.        | Conteo de holdings con valor > 0.                              |
| **positions_count**     | Integer      | No          | Número de posiciones activas.      | Conteo de posiciones con units > 0.                            |

---


## 2. Modelo Entidad-Relación (ER)

### 2.1. Representación Gráfica (Tablas, Campos, Tipos y Relaciones)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                                                                                                             │
│                                                         ┌──────────────────────────────────────┐                                                                            │
│                                                         │              holdings                │                                                                            │
│                                                         ├──────────────────────────────────────┤                                                                            │
│                                                         │ PK │ holding_id       │ VARCHAR(50)  │                                                                            │
│                                                         ├────┼──────────────────┼──────────────┤                                                                            │
│                                                         │    │ name             │ VARCHAR(255) │                                                                            │
│                                                         │    │ level            │ ENUM         │                                                                            │
│                                                         │    │ class            │ ENUM         │                                                                            │
│                                                         │    │ type             │ ENUM         │                                                                            │
│                                                         │    │ holding_currency │ CHAR(3)      │                                                                            │
│                                                         │    │ notes            │ TEXT         │                                                                            │
│                                                         └───────────────────┬──────────────────┘                                                                            │
│                                                                             │                                                                                               │
│                           ┌─────────────────────────────────────────────────┼─────────────────────────────────────────────┐                                                 │
│                           │                                                 │                                             │                                                 │
│                           ▼                                                 ▼                                             ▼                                                 │
│  ┌──────────────────────────────────────────┐    ┌──────────────────────────────────────┐    ┌─────────────────────────────────────────────────┐                            │
│  │        holding_transactions              │    │            positions                 │    │              valuations (diario)                │                            │
│  ├──────────────────────────────────────────┤    ├──────────────────────────────────────┤    ├─────────────────────────────────────────────────┤                            │
│  │ PK  │ id              │ SERIAL           │    │ PK  │ position_id    │ VARCHAR(50)   │    │ PK  │ id                 │ SERIAL              │                            │
│  ├─────┼─────────────────┼──────────────────┤    ├─────┼────────────────┼───────────────┤    ├─────┼────────────────────┼─────────────────────┤                            │
│  │ FK1 │ holding_id      │ VARCHAR(50)      │    │ FK1 │ holding_id     │ VARCHAR(50)   │    │ FK1 │ entity_id          │ VARCHAR(50)         │◄──┐                        │
│  ├─────┼─────────────────┼──────────────────┤    ├─────┼────────────────┼───────────────┤    ├─────┼────────────────────┼─────────────────────┤   │                        │
│  │     │ date            │ DATE             │    │     │ name           │ VARCHAR(255)  │    │     │ entity_type        │ ENUM                │   │                        │
│  │     │ type            │ ENUM             │    │     │ ticker         │ VARCHAR(50)   │    │     │ date               │ DATE                │   │                        │
│  │     │ amount          │ DECIMAL(18,4)    │    │     │ currency       │ CHAR(3)       │    │     │ value              │ DECIMAL(18,4)       │   │                        │
│  │     │ currency        │ CHAR(3)          │    └─────────────┬────────────────────────┘    │     │ units              │ DECIMAL(18,6)       │   │                        │
│  │     │ notes           │ TEXT             │                  │                             │     │ price_per_unit     │ DECIMAL(18,6)       │   │                        │
│  └──────────────────────────────────────────┘                  │                             │     │ cost_basis         │ DECIMAL(18,4)       │   │                        │
│                                                                │                             │     │ currency           │ CHAR(3)             │   │                        │
│                                                                ▼                             │     │ change_1d          │ DECIMAL(18,4)       │   │                        │
│                                              ┌──────────────────────────────────────────┐    │     │ change_1d_pct      │ DECIMAL(8,4)        │   │                        │
│                                              │        position_transactions             │    │     │ unrealized_pnl     │ DECIMAL(18,4)       │   │                        │
│                                              ├──────────────────────────────────────────┤    │     │ unrealized_pnl_pct │ DECIMAL(8,4)        │   │                        │
│                                              │ PK  │ id              │ SERIAL           │    │     │ source             │ ENUM                │   │                        │
│                                              ├─────┼─────────────────┼──────────────────┤    │     │ notes              │ TEXT                │   │                        │
│                                              │ FK1 │ position_id     │ VARCHAR(50)      │────┼─────│ created_at         │ TIMESTAMP           │   │                        │
│                                              ├─────┼─────────────────┼──────────────────┤    │     │ UNIQUE(entity_id, date)                  │   │                        │
│                                              │     │ date            │ DATE             │    └─────────────────────────────────────────────────┘   │                        │
│                                              │     │ type            │ ENUM             │                                                          │                        │
│                                              │     │ units           │ DECIMAL(18,6)    │                                                          │                        │
│                                              │     │ price_per_unit  │ DECIMAL(18,6)    │    ┌─────────────────────────────────────────────────┐   │                        │
│                                              │     │ amount          │ DECIMAL(18,4)    │    │      daily_portfolio_snapshots                  │   │                        │
│                                              │     │ currency        │ CHAR(3)          │    ├─────────────────────────────────────────────────┤   │                        │
│                                              │     │ notes           │ TEXT             │    │ PK  │ id                 │ SERIAL              │   │                        │
│                                              └──────────────────────────────────────────┘    ├─────┼────────────────────┼─────────────────────┤   │                        │
│                                                                                              │     │ date (UNIQUE)      │ DATE                │   │                        │
│                                                                                              │     │ total_assets       │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ total_liabilities  │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ net_worth          │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ investment_value   │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ cash_value         │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ debt_value         │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ change_1d          │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ change_1d_pct      │ DECIMAL(8,4)        │   │                        │
│                                                                                              │     │ change_mtd         │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ change_ytd         │ DECIMAL(18,4)       │   │                        │
│                                                                                              │     │ change_ytd_pct     │ DECIMAL(8,4)        │   │                        │
│                                                                                              │     │ base_currency      │ CHAR(3)             │   │                        │
│                                                                                              │     │ holdings_count     │ INTEGER             │   │                        │
│                                                                                              │     │ positions_count    │ INTEGER             │───┘                        │
│                                                                                              │     │ created_at         │ TIMESTAMP           │                            │
│                                                                                              └─────────────────────────────────────────────────┘                            │
│                                                                                                                                                                             │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘

LEYENDA:
  PK  = Primary Key (Clave Primaria)
  FK1 = Foreign Key (Clave Foránea)
  ──▶ = Relación 1:N (Uno a Muchos)

TIPOS DE DATOS:
  • VARCHAR(n)    = Cadena de texto de longitud variable (máx n caracteres)
  • CHAR(n)       = Cadena de texto de longitud fija (n caracteres)
  • TEXT          = Texto largo sin límite
  • DATE          = Fecha (dd/mm/yyyy)
  • DECIMAL(p,s)  = Número decimal (p=precisión, s=escala)
  • SERIAL        = Entero autoincremental
  • ENUM          = Valor restringido a lista predefinida
  • TIMESTAMP     = Fecha y hora (auditoría)
  • INTEGER       = Número entero

RELACIONES:
  • holdings (1) ──▶ (N) holding_transactions
  • holdings (1) ──▶ (N) positions
  • holdings (1) ──▶ (N) valuations (donde entity_type = 'HOLDING')
  • positions (1) ──▶ (N) position_transactions
  • positions (1) ──▶ (N) valuations (donde entity_type = 'POSITION')
  • daily_portfolio_snapshots: Tabla independiente, un registro por día

VALORES ENUMERADOS:
  • holdings.level:  investment | cash | debt
  • holdings.class:  Ver sección 4 (Enumerados)
  • holdings.type:   Ver sección 4 (Enumerados)
  • holding_transactions.type: DEPOSIT | WITHDRAWAL | INCOME | EXPENSE
  • position_transactions.type: BUY | SELL | INCOME | CORP.ACTION
  • valuations.entity_type: HOLDING | POSITION
  • valuations.source: MANUAL | API | CALCULATED | IMPORTED
```

```mermaid
erDiagram
    %% Entities
    HOLDINGS {
        string Holding_id PK "H1, H2..."
        string Name "Free text"
        enum Level "investment, cash, debt"
        enum Class "See Enum list"
        enum Type "See Enum list"
        string(3) Holding_currency "USD, EUR..."
        string Notes "Optional"
    }

    HOLDING_TRANSACTIONS {
        string(50) Holding_id FK
        date Date "dd/mm/yyyy"
        enum Type "DEPOSIT, WITHDRAWAL, INCOME, EXPENSE"
        decimal Amount
        string(3) Currency
        string Notes
    }

    POSITIONS {
        string(50) Position_id PK "P1, P2..."
        string(50) Holding_id FK
        string Name "Optional"
        string Ticker "AAPL, TSLA..."
        string(3) Currency
    }

    POSITION_TRANSACTIONS {
        string(50) Position_id FK
        date Date
        enum Type "BUY, SELL, INCOME, CORP.ACTION"
        decimal Units
        decimal Price_per_unit
        decimal Amount
        string(3) Currency
        string Notes
    }

    VALUATIONS {
        serial Id PK "Auto-incremental"
        string(50) Entity_id FK "Polymorphic: Holding_id OR Position_id"
        enum Entity_type "HOLDING, POSITION"
        date Date "dd/mm/yyyy - Daily tracking"
        decimal Value "Current market value"
        decimal Units "Only for positions"
        decimal Price_per_unit "Only for positions"
        decimal Cost_basis "Total acquisition cost"
        string(3) Currency
        decimal Change_1d "Daily change amount"
        decimal Change_1d_pct "Daily change %"
        decimal Unrealized_pnl "Value - Cost_basis"
        decimal Unrealized_pnl_pct "% P/L"
        enum Source "MANUAL, API, CALCULATED, IMPORTED"
        string Notes
    }

    DAILY_PORTFOLIO_SNAPSHOTS {
        serial Id PK "Auto-incremental"
        date Date "dd/mm/yyyy - One per day"
        decimal Total_assets "Investments + Cash"
        decimal Total_liabilities "Debt"
        decimal Net_worth "Assets - Liabilities"
        decimal Investment_value
        decimal Cash_value
        decimal Debt_value
        decimal Change_1d "Daily change"
        decimal Change_1d_pct "Daily change %"
        decimal Change_mtd "Month-to-date"
        decimal Change_ytd "Year-to-date"
        decimal Change_ytd_pct "YTD %"
        string(3) Base_currency "Portfolio currency"
        int Holdings_count
        int Positions_count
    }

    %% Relationships
    HOLDINGS ||--o{ POSITIONS : "contiene (1:N)"
    HOLDINGS ||--o{ HOLDING_TRANSACTIONS : "tiene (1:N)"
    HOLDINGS ||--o{ VALUATIONS : "valorado en (1:N) [diario]"
    POSITIONS ||--o{ POSITION_TRANSACTIONS : "tiene (1:N)"
    POSITIONS ||--o{ VALUATIONS : "valorado en (1:N) [diario]"
```

### Tipos de relaciones:

* **1 a N**: Un Holding puede tener múltiples Transacciones (Holding_Transactions).
* **1 a N**: Un Holding puede tener múltiples Posiciones (Positions).
* **1 a N**: Una Posición puede tener múltiples Transacciones (Position_Transactions).
* **1 a N (Polimórfica)**: Tanto Holdings como Positions pueden tener múltiples Valoraciones (Valuations).

---

## 3. Estructura de Tablas de Base de Datos (SQL Sugerido)

```sql
CREATE TABLE Holdings (
    holding_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    level VARCHAR(50) NOT NULL,
    class VARCHAR(50) NOT NULL,
    type VARCHAR(50) NOT NULL,
    holding_currency CHAR(3) NOT NULL,
    notes TEXT
);

CREATE TABLE Holding_Transactions (
    id SERIAL PRIMARY KEY,
    holding_id VARCHAR(50) REFERENCES Holdings(holding_id),
    date DATE NOT NULL,
    type VARCHAR(20) CHECK (type IN ('DEPOSIT', 'WITHDRAWAL', 'INCOME', 'EXPENSE')),
    amount DECIMAL(18, 4) NOT NULL,
    currency CHAR(3) NOT NULL,
    notes TEXT
);

CREATE TABLE Positions (
    position_id VARCHAR(50) PRIMARY KEY,
    holding_id VARCHAR(50) REFERENCES Holdings(holding_id),
    name VARCHAR(255),
    ticker VARCHAR(50) NOT NULL,
    currency CHAR(3) NOT NULL
);

CREATE TABLE Position_Transactions (
    id SERIAL PRIMARY KEY,
    position_id VARCHAR(50) REFERENCES Positions(position_id),
    date DATE NOT NULL,
    type VARCHAR(20) CHECK (type IN ('BUY', 'SELL', 'INCOME', 'CORP.ACTION')),
    units DECIMAL(18, 6),
    price_per_unit DECIMAL(18, 6),
    amount DECIMAL(18, 4),
    currency CHAR(3) NOT NULL,
    notes TEXT
);

CREATE TABLE Valuations (
    id SERIAL PRIMARY KEY,
    entity_id VARCHAR(50) NOT NULL,
    entity_type VARCHAR(20) NOT NULL CHECK (entity_type IN ('HOLDING', 'POSITION')),
    date DATE NOT NULL,
    value DECIMAL(18, 4) NOT NULL,
    units DECIMAL(18, 6),
    price_per_unit DECIMAL(18, 6),
    cost_basis DECIMAL(18, 4),
    currency CHAR(3) NOT NULL,
    change_1d DECIMAL(18, 4),
    change_1d_pct DECIMAL(8, 4),
    unrealized_pnl DECIMAL(18, 4),
    unrealized_pnl_pct DECIMAL(8, 4),
    source VARCHAR(20) CHECK (source IN ('MANUAL', 'API', 'CALCULATED', 'IMPORTED')),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(entity_id, date)  -- Solo una valoración por entidad por día
);

CREATE TABLE Daily_Portfolio_Snapshots (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL UNIQUE,  -- Una fila por día
    total_assets DECIMAL(18, 4) NOT NULL,
    total_liabilities DECIMAL(18, 4) NOT NULL,
    net_worth DECIMAL(18, 4) NOT NULL,
    investment_value DECIMAL(18, 4),
    cash_value DECIMAL(18, 4),
    debt_value DECIMAL(18, 4),
    change_1d DECIMAL(18, 4),
    change_1d_pct DECIMAL(8, 4),
    change_mtd DECIMAL(18, 4),
    change_ytd DECIMAL(18, 4),
    change_ytd_pct DECIMAL(8, 4),
    base_currency CHAR(3) NOT NULL,
    holdings_count INTEGER,
    positions_count INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para consultas de tendencias
CREATE INDEX idx_valuations_entity_date ON Valuations(entity_id, date DESC);
CREATE INDEX idx_valuations_date ON Valuations(date DESC);
CREATE INDEX idx_portfolio_snapshots_date ON Daily_Portfolio_Snapshots(date DESC);
```

---

## 4. Enumerados Necesarios

### Jerarquía Level > Class > Type

* **investment**
  * **fundsBrokersNBanks** -> `securitiesPortfolios`, `bankAccounts`, `currentAccounts`, `privateEquityFunds`, `ventureCapitalFunds`, `hedgeFunds`, `structuredProducts`, `other`.
  * **crypto** -> `exchange`, `wallet`, `advancedExchange`, `other`.
  * **luxuryAssets** -> `jewelleryNWatches`, `carsNBoats`, `artNNFTs`, `wine`, `other`.
  * **commodities** -> `preciousMetals`, `other`.
  * **privateCompanies** -> `privateCompanyShares`, `privateLoans`, `other`.
  * **realEstate** -> `residential`, `commercial`, `land`, `other`.
  * **retirementPlans** -> `managedPensionFunds`, `selfDirectedSchemes`, `other`.
  * **other** -> `vehicles`, `other`.
* **cash**
  * **cash** -> `currentAccounts`, `notesNCoins`, `bankAccounts`, `other`.
* **debt**
  * **mortgages** -> `mortgages`, `other`.
  * **creditCards** -> `creditCards`, `other`.
  * **personalLoans** -> `studentLoans`, `carLoans`, `consumerLoans`, `other`.
  * **other** -> `other`.

### Transaction Types

* **Holding Scope**: `DEPOSIT`, `WITHDRAWAL`, `INCOME`, `EXPENSE`
* **Position Scope**: `BUY`, `SELL`, `INCOME`, `CORP.ACTION`

---

## 5. Juego de Datos de Ejemplo (Nuevo)

### Holdings

| Holding_id        | Name                | Level      | Class              | Type                 | Holding_currency | Notes                     |
| ----------------- | ------------------- | ---------- | ------------------ | -------------------- | ---------------- | ------------------------- |
| **HLD_001** | Cartera Tecnología | investment | fundsBrokersNBanks | securitiesPortfolios | EUR              | Inversión en tech stocks |
| **HLD_002** | Casa Playa          | investment | realEstate         | residential          | EUR              | Apartamento vacacional    |
| **HLD_003** | Cuenta Ahorro       | cash       | cash               | bankAccounts         | USD              | Fondo de emergencia       |

### Positions (Linked to HLD_001)

| Holding_id        | Position_id       | Position name | Ticker | Currency |
| ----------------- | ----------------- | ------------- | ------ | -------- |
| **HLD_001** | **POS_001** | Nvidia Corp   | NVDA   | USD      |
| **HLD_001** | **POS_002** | Microsoft     | MSFT   | USD      |

### Holding Transactions

| Holding_id        | Date       | Type    | Amount   | Currency | Notes                   |
| ----------------- | ---------- | ------- | -------- | -------- | ----------------------- |
| **HLD_001** | 01/01/2024 | DEPOSIT | 10000.00 | EUR      | Aportación inicial     |
| **HLD_003** | 15/01/2024 | EXPENSE | 50.00    | USD      | Comisión mantenimiento |

### Position Transactions

| Position_id       | Date       | Type   | Units | Price per unit | Amount  | Currency | Notes                |
| ----------------- | ---------- | ------ | ----- | -------------- | ------- | -------- | -------------------- |
| **POS_001** | 02/01/2024 | BUY    | 10    | 480.00         | 4800.00 | USD      | Compra inicial NVDA  |
| **POS_001** | 01/06/2024 | INCOME | 0     | 0              | 15.00   | USD      | Dividendo trimestral |
| **POS_002** | 05/01/2024 | BUY    | 5     | 350.00         | 1750.00 | USD      | Compra MSFT          |

### Valuations (Historial Diario - Ejemplo 7 días)

Ejemplo de seguimiento diario para la posición POS_001 (NVDA):

| id | entity_id     | entity_type | date       | value    | units | price_per_unit | cost_basis | currency | change_1d | change_1d_pct | unrealized_pnl | unrealized_pnl_pct | source |
|----|---------------|-------------|------------|----------|-------|----------------|------------|----------|-----------|---------------|----------------|---------------------|--------|
| 1  | **POS_001**   | POSITION    | 24/12/2024 | 11200.00 | 10    | 1120.00        | 4800.00    | USD      | NULL      | NULL          | 6400.00        | 133.33              | API    |
| 2  | **POS_001**   | POSITION    | 25/12/2024 | 11150.00 | 10    | 1115.00        | 4800.00    | USD      | -50.00    | -0.45         | 6350.00        | 132.29              | API    |
| 3  | **POS_001**   | POSITION    | 26/12/2024 | 11380.00 | 10    | 1138.00        | 4800.00    | USD      | 230.00    | 2.06          | 6580.00        | 137.08              | API    |
| 4  | **POS_001**   | POSITION    | 27/12/2024 | 11500.00 | 10    | 1150.00        | 4800.00    | USD      | 120.00    | 1.05          | 6700.00        | 139.58              | API    |
| 5  | **POS_001**   | POSITION    | 28/12/2024 | 11420.00 | 10    | 1142.00        | 4800.00    | USD      | -80.00    | -0.70         | 6620.00        | 137.92              | API    |
| 6  | **POS_001**   | POSITION    | 29/12/2024 | 11680.00 | 10    | 1168.00        | 4800.00    | USD      | 260.00    | 2.28          | 6880.00        | 143.33              | API    |
| 7  | **POS_001**   | POSITION    | 30/12/2024 | 12000.00 | 10    | 1200.00        | 4800.00    | USD      | 320.00    | 2.74          | 7200.00        | 150.00              | API    |

Ejemplo para holding de inmueble (valoración mensual):

| id | entity_id     | entity_type | date       | value     | units | price_per_unit | cost_basis | currency | change_1d | change_1d_pct | unrealized_pnl | unrealized_pnl_pct | source |
|----|---------------|-------------|------------|-----------|-------|----------------|------------|----------|-----------|---------------|----------------|---------------------|--------|
| 8  | **HLD_002**   | HOLDING     | 30/11/2024 | 245000.00 | NULL  | NULL           | 180000.00  | EUR      | NULL      | NULL          | 65000.00       | 36.11               | MANUAL |
| 9  | **HLD_002**   | HOLDING     | 31/12/2024 | 250000.00 | NULL  | NULL           | 180000.00  | EUR      | 5000.00   | 2.04          | 70000.00       | 38.89               | MANUAL |

### Daily Portfolio Snapshots (Resumen diario del patrimonio)

| id | date       | total_assets | total_liabilities | net_worth  | investment_value | cash_value | debt_value | change_1d | change_1d_pct | change_mtd | change_ytd  | change_ytd_pct | base_currency | holdings_count | positions_count |
|----|------------|--------------|-------------------|------------|------------------|------------|------------|-----------|---------------|------------|-------------|----------------|---------------|----------------|-----------------|
| 1  | 24/12/2024 | 285200.00    | 120000.00         | 165200.00  | 273200.00        | 12000.00   | 120000.00  | NULL      | NULL          | NULL       | NULL        | NULL           | EUR           | 3              | 2               |
| 2  | 25/12/2024 | 285150.00    | 120000.00         | 165150.00  | 273150.00        | 12000.00   | 120000.00  | -50.00    | -0.03         | -50.00     | 15150.00    | 10.10          | EUR           | 3              | 2               |
| 3  | 26/12/2024 | 285380.00    | 120000.00         | 165380.00  | 273380.00        | 12000.00   | 120000.00  | 230.00    | 0.14          | 180.00     | 15380.00    | 10.26          | EUR           | 3              | 2               |
| 4  | 27/12/2024 | 285500.00    | 120000.00         | 165500.00  | 273500.00        | 12000.00   | 120000.00  | 120.00    | 0.07          | 300.00     | 15500.00    | 10.34          | EUR           | 3              | 2               |
| 5  | 28/12/2024 | 285420.00    | 120000.00         | 165420.00  | 273420.00        | 12000.00   | 120000.00  | -80.00    | -0.05         | 220.00     | 15420.00    | 10.28          | EUR           | 3              | 2               |
| 6  | 29/12/2024 | 285680.00    | 120000.00         | 165680.00  | 273680.00        | 12000.00   | 120000.00  | 260.00    | 0.16          | 480.00     | 15680.00    | 10.46          | EUR           | 3              | 2               |
| 7  | 30/12/2024 | 286000.00    | 120000.00         | 166000.00  | 274000.00        | 12000.00   | 120000.00  | 320.00    | 0.19          | 800.00     | 16000.00    | 10.67          | EUR           | 3              | 2               |
