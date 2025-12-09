// ============================================
// PORTFOLIO DATA - ALIGNED WITH DATA MODEL.MD
// Data source: Holdings.csv and related exports
// ============================================

// Exchange rates (for currency conversion)
const EXCHANGE_RATES = {
  EUR: 1.0,
  USD: 0.858,  // 1 USD = 0.858 EUR (approximate)
  GBP: 1.17
};

// ============================================
// 1. HOLDINGS (Cartera) - Following Data Model 1.1
// Fields: holding_id, name, level, class, type, holding_currency, notes
// NO value field - values come from Valuations
// ============================================
const HOLDINGS_DATA = [
  // Investment - Funds, Brokers & Banks
  {
    holding_id: 'HLD_001',
    name: 'ES7114650100942042112736',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'bankAccounts',
    holding_currency: 'EUR',
    notes: 'Bank account'
  },
  {
    holding_id: 'HLD_002',
    name: 'CUENTA CORRIENTE',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'bankAccounts',
    holding_currency: 'EUR',
    notes: 'Current account'
  },
  {
    holding_id: 'HLD_003',
    name: 'CUENTA EMPLEADOS',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'bankAccounts',
    holding_currency: 'EUR',
    notes: 'Employee account'
  },
  {
    holding_id: 'HLD_004',
    name: 'DEPOSITO DE CUSTODIA',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'securitiesPortfolios',
    holding_currency: 'EUR',
    notes: 'Securities custody account'
  },
  {
    holding_id: 'HLD_005',
    name: 'SASSOLA',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'securitiesPortfolios',
    holding_currency: 'EUR',
    notes: 'Investment fund'
  },
  {
    holding_id: 'HLD_006',
    name: 'SANTANDER OPCIONES',
    level: 'investment',
    class: 'fundsBrokersNBanks',
    type: 'securitiesPortfolios',
    holding_currency: 'EUR',
    notes: 'Options account'
  },
  // Investment - Real Estate
  {
    holding_id: 'HLD_007',
    name: 'APARTAMENTO',
    level: 'investment',
    class: 'realEstate',
    type: 'residential',
    holding_currency: 'EUR',
    notes: 'Residential property'
  },
  {
    holding_id: 'HLD_008',
    name: 'CASA ABUELOS',
    level: 'investment',
    class: 'realEstate',
    type: 'residential',
    holding_currency: 'EUR',
    notes: 'Family property'
  },
  // Investment - Crypto
  {
    holding_id: 'HLD_009',
    name: 'Coinbase Exchange (Crypto)',
    level: 'investment',
    class: 'crypto',
    type: 'exchange',
    holding_currency: 'USD',
    notes: 'Coinbase crypto exchange'
  },
  {
    holding_id: 'HLD_010',
    name: 'Binance Spot Trading Account',
    level: 'investment',
    class: 'crypto',
    type: 'exchange',
    holding_currency: 'USD',
    notes: 'Binance spot trading'
  },
  {
    holding_id: 'HLD_011',
    name: 'Binance Earn Trading Account',
    level: 'investment',
    class: 'crypto',
    type: 'exchange',
    holding_currency: 'USD',
    notes: 'Binance earn/staking'
  },
  // Investment - Retirement Plans
  {
    holding_id: 'HLD_012',
    name: 'Plan 2040 (Public Instruments)',
    level: 'investment',
    class: 'retirementPlans',
    type: 'managedPensionFunds',
    holding_currency: 'EUR',
    notes: 'Pension plan'
  },
  {
    holding_id: 'HLD_013',
    name: 'PLAN PENSIONES SANTANDER',
    level: 'investment',
    class: 'retirementPlans',
    type: 'managedPensionFunds',
    holding_currency: 'EUR',
    notes: 'Santander pension fund'
  },
  // Debt
  {
    holding_id: 'HLD_014',
    name: 'Credit Card',
    level: 'debt',
    class: 'creditCards',
    type: 'creditCards',
    holding_currency: 'EUR',
    notes: 'Credit card balance'
  }
];

// ============================================
// 2. HOLDING TRANSACTIONS - Following Data Model 1.2
// Fields: id, holding_id (FK), date, type, amount, currency, notes
// ============================================
const HOLDING_TRANSACTIONS_DATA = [
  // CUENTA EMPLEADOS - Sample transactions from CSV
  { id: 1, holding_id: 'HLD_003', date: '2025-12-05', type: 'WITHDRAWAL', amount: -11.10, currency: 'EUR', notes: 'Servigas Mantenimiento' },
  { id: 2, holding_id: 'HLD_003', date: '2025-12-02', type: 'DEPOSIT', amount: 797.26, currency: 'EUR', notes: 'ALQUI. MENSUAL BUSTAMANTE 26' },
  { id: 3, holding_id: 'HLD_003', date: '2025-12-01', type: 'WITHDRAWAL', amount: -113.61, currency: 'EUR', notes: 'RECIBO BUSTAMANTE 26' },
  { id: 4, holding_id: 'HLD_003', date: '2025-11-28', type: 'WITHDRAWAL', amount: -2500.00, currency: 'EUR', notes: 'Transferencia mensual' },
  { id: 5, holding_id: 'HLD_003', date: '2025-11-24', type: 'DEPOSIT', amount: 3988.89, currency: 'EUR', notes: 'NOMINA BANCO' },
  { id: 6, holding_id: 'HLD_003', date: '2025-11-07', type: 'INCOME', amount: 16.05, currency: 'EUR', notes: 'ABONO RENDIMIENTOS CAIXABANK' },
  { id: 7, holding_id: 'HLD_003', date: '2025-11-03', type: 'INCOME', amount: 392.35, currency: 'EUR', notes: 'ABONO RENDIMIENTOS BANCO SANTANDER' },
  { id: 8, holding_id: 'HLD_003', date: '2025-10-23', type: 'DEPOSIT', amount: 4376.31, currency: 'EUR', notes: 'NOMINA BANCO' },
  { id: 9, holding_id: 'HLD_003', date: '2025-09-24', type: 'DEPOSIT', amount: 4378.20, currency: 'EUR', notes: 'NOMINA BANCO' },
  { id: 10, holding_id: 'HLD_003', date: '2025-08-22', type: 'DEPOSIT', amount: 4379.82, currency: 'EUR', notes: 'NOMINA BANCO' },
  
  // DEPOSITO DE CUSTODIA transactions
  { id: 11, holding_id: 'HLD_004', date: '2025-08-28', type: 'DEPOSIT', amount: 5540.81, currency: 'EUR', notes: 'VENTA CROWDSTRIKE' },
  { id: 12, holding_id: 'HLD_004', date: '2025-08-28', type: 'WITHDRAWAL', amount: -15476.00, currency: 'EUR', notes: 'COMPRA VIASAT' },
  { id: 13, holding_id: 'HLD_004', date: '2025-08-28', type: 'DEPOSIT', amount: 17281.68, currency: 'EUR', notes: 'VENTA NVIDIA' },
  { id: 14, holding_id: 'HLD_004', date: '2025-07-28', type: 'WITHDRAWAL', amount: -4980.00, currency: 'EUR', notes: 'COMPRA MEXEDIA' },
  
  // SASSOLA
  { id: 15, holding_id: 'HLD_005', date: '2025-07-29', type: 'DEPOSIT', amount: 200000.00, currency: 'EUR', notes: 'INVERSION' }
];

// ============================================
// 3. POSITIONS (Posiciones) - Following Data Model 1.3
// Fields: position_id (PK), holding_id (FK), name, ticker, currency
// NO units, price, value - those go in Valuations
// ============================================
const POSITIONS_DATA = [
  // DEPOSITO DE CUSTODIA positions
  { position_id: 'POS_001', holding_id: 'HLD_004', name: 'NVIDIA', ticker: 'NVDA', currency: 'EUR' },
  { position_id: 'POS_002', holding_id: 'HLD_004', name: 'CrowdStrike', ticker: 'CRWD', currency: 'EUR' },
  { position_id: 'POS_003', holding_id: 'HLD_004', name: 'Banco Santander', ticker: 'SAN.MC', currency: 'EUR' },
  { position_id: 'POS_004', holding_id: 'HLD_004', name: 'CaixaBank', ticker: 'CABK.MC', currency: 'EUR' },
  { position_id: 'POS_005', holding_id: 'HLD_004', name: 'Mexedia', ticker: 'ALMEX.PA', currency: 'EUR' },
  { position_id: 'POS_006', holding_id: 'HLD_004', name: 'D-Wave', ticker: 'QBTS', currency: 'EUR' },
  { position_id: 'POS_007', holding_id: 'HLD_004', name: 'Viasat', ticker: 'VSAT', currency: 'EUR' },
  
  // Coinbase positions
  { position_id: 'POS_008', holding_id: 'HLD_009', name: 'Ethereum', ticker: 'ETH', currency: 'USD' },
  { position_id: 'POS_009', holding_id: 'HLD_009', name: 'Bitcoin', ticker: 'BTC', currency: 'USD' },
  
  // Binance Spot positions
  { position_id: 'POS_010', holding_id: 'HLD_010', name: 'Solana', ticker: 'SOL', currency: 'USD' },
  { position_id: 'POS_011', holding_id: 'HLD_010', name: 'Ethereum', ticker: 'ETH', currency: 'USD' },
  { position_id: 'POS_012', holding_id: 'HLD_010', name: 'Binance Coin', ticker: 'BNB', currency: 'USD' },
  { position_id: 'POS_013', holding_id: 'HLD_010', name: 'Bitcoin', ticker: 'BTC', currency: 'USD' },
  { position_id: 'POS_014', holding_id: 'HLD_010', name: 'EthereumPoW', ticker: 'ETHW', currency: 'USD' },
  { position_id: 'POS_015', holding_id: 'HLD_010', name: 'Cardano', ticker: 'ADA', currency: 'USD' },
  { position_id: 'POS_016', holding_id: 'HLD_010', name: 'Quantstamp', ticker: 'QSP', currency: 'USD' },
  { position_id: 'POS_017', holding_id: 'HLD_010', name: 'Celestia', ticker: 'TIA', currency: 'USD' },
  { position_id: 'POS_018', holding_id: 'HLD_010', name: 'Stellar', ticker: 'XLM', currency: 'USD' },
  
  // Binance Earn positions
  { position_id: 'POS_019', holding_id: 'HLD_011', name: 'Solana (Earn)', ticker: 'SOL', currency: 'USD' },
  { position_id: 'POS_020', holding_id: 'HLD_011', name: 'Cardano (Earn)', ticker: 'ADA', currency: 'USD' }
];

// ============================================
// 4. POSITION TRANSACTIONS - Following Data Model 1.4
// Fields: id, position_id (FK), date, type, units, price_per_unit, amount, currency, notes
// ============================================
const POSITION_TRANSACTIONS_DATA = [
  // NVIDIA transactions
  { id: 1, position_id: 'POS_001', date: '2025-09-01', type: 'SELL', units: -113, price_per_unit: 180.93, amount: -20445.09, currency: 'USD', notes: 'VENTA DE TITULOS' },
  { id: 2, position_id: 'POS_001', date: '2025-01-30', type: 'BUY', units: 113, price_per_unit: 121.88, amount: 13772.44, currency: 'USD', notes: 'COMPRA TITULOS' },
  { id: 3, position_id: 'POS_001', date: '2025-01-29', type: 'SELL', units: -120, price_per_unit: 117.38, amount: -14085.60, currency: 'USD', notes: 'VENTA DE TITULOS' },
  { id: 4, position_id: 'POS_001', date: '2025-01-17', type: 'BUY', units: 120, price_per_unit: 134.06, amount: 16087.62, currency: 'EUR', notes: 'TRASP.INTERN' },
  
  // Banco Santander dividends
  { id: 5, position_id: 'POS_003', date: '2025-11-03', type: 'INCOME', units: null, price_per_unit: null, amount: 392.35, currency: 'EUR', notes: 'ABONO RENDIMIENTOS' },
  { id: 6, position_id: 'POS_003', date: '2025-05-02', type: 'INCOME', units: null, price_per_unit: null, amount: 375.29, currency: 'EUR', notes: 'ABONO RENDIMIENTOS' },
  
  // CaixaBank dividends
  { id: 7, position_id: 'POS_004', date: '2025-11-07', type: 'INCOME', units: null, price_per_unit: null, amount: 16.05, currency: 'EUR', notes: 'ABONO RENDIMIENTOS' },
  { id: 8, position_id: 'POS_004', date: '2025-04-24', type: 'INCOME', units: null, price_per_unit: null, amount: 27.37, currency: 'EUR', notes: 'ABONO RENDIMIENTOS' },
  
  // D-Wave purchases
  { id: 9, position_id: 'POS_006', date: '2025-08-18', type: 'BUY', units: 317, price_per_unit: 15.91, amount: 5043.45, currency: 'EUR', notes: 'COMPRA D-WAVE QUANTUM' },
  
  // Viasat purchase
  { id: 10, position_id: 'POS_007', date: '2025-08-28', type: 'BUY', units: 543, price_per_unit: 28.50, amount: 15476.00, currency: 'EUR', notes: 'COMPRA VIASAT' }
];

// ============================================
// 5. VALUATIONS (Valoraciones Diarias) - Following Data Model 1.5
// Polymorphic table for both Holdings and Positions
// Fields: id, entity_id, entity_type, date, value, units, price_per_unit,
//         cost_basis, currency, change_1d, change_1d_pct, unrealized_pnl,
//         unrealized_pnl_pct, source, notes
// ============================================
const VALUATIONS_DATA = [
  // ========== HOLDING VALUATIONS ==========
  // HLD_001 - ES71... Bank Account
  { id: 1, entity_id: 'HLD_001', entity_type: 'HOLDING', date: '2025-12-06', value: 4.07, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },
  
  // HLD_002 - CUENTA CORRIENTE
  { id: 2, entity_id: 'HLD_002', entity_type: 'HOLDING', date: '2025-12-06', value: 1175.32, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },
  
  // HLD_003 - CUENTA EMPLEADOS
  { id: 3, entity_id: 'HLD_003', entity_type: 'HOLDING', date: '2025-12-06', value: 80226.25, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: -11.10, change_1d_pct: -0.01, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },
  { id: 4, entity_id: 'HLD_003', entity_type: 'HOLDING', date: '2025-12-05', value: 80237.35, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: null, change_1d_pct: null, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },
  
  // HLD_004 - DEPOSITO DE CUSTODIA (value is sum of positions)
  { id: 5, entity_id: 'HLD_004', entity_type: 'HOLDING', date: '2025-12-06', value: 67651.38, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: 350.25, change_1d_pct: 0.52, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'CALCULATED', notes: 'Sum of position values' },
  
  // HLD_005 - SASSOLA
  { id: 6, entity_id: 'HLD_005', entity_type: 'HOLDING', date: '2025-12-06', value: 1134873.26, units: null, price_per_unit: null, cost_basis: 200000.00, currency: 'EUR', change_1d: 1250.00, change_1d_pct: 0.11, unrealized_pnl: 934873.26, unrealized_pnl_pct: 467.44, source: 'IMPORTED', notes: null },
  { id: 7, entity_id: 'HLD_005', entity_type: 'HOLDING', date: '2025-12-01', value: 1130000.00, units: null, price_per_unit: null, cost_basis: 200000.00, currency: 'EUR', change_1d: null, change_1d_pct: null, unrealized_pnl: 930000.00, unrealized_pnl_pct: 465.00, source: 'IMPORTED', notes: null },
  
  // HLD_006 - SANTANDER OPCIONES
  { id: 8, entity_id: 'HLD_006', entity_type: 'HOLDING', date: '2025-12-06', value: 168539.36, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: 520.00, change_1d_pct: 0.31, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },
  
  // HLD_007 - APARTAMENTO
  { id: 9, entity_id: 'HLD_007', entity_type: 'HOLDING', date: '2025-12-06', value: 300000.00, units: null, price_per_unit: null, cost_basis: 180000.00, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: 120000.00, unrealized_pnl_pct: 66.67, source: 'MANUAL', notes: 'Property valuation' },
  
  // HLD_008 - CASA ABUELOS
  { id: 10, entity_id: 'HLD_008', entity_type: 'HOLDING', date: '2025-12-06', value: 100000.00, units: null, price_per_unit: null, cost_basis: 50000.00, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: 50000.00, unrealized_pnl_pct: 100.00, source: 'MANUAL', notes: 'Property valuation' },
  
  // HLD_009 - Coinbase Exchange
  { id: 11, entity_id: 'HLD_009', entity_type: 'HOLDING', date: '2025-12-06', value: 32053.15, units: null, price_per_unit: null, cost_basis: null, currency: 'USD', change_1d: -1250.00, change_1d_pct: -3.75, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'API', notes: null },
  
  // HLD_010 - Binance Spot
  { id: 12, entity_id: 'HLD_010', entity_type: 'HOLDING', date: '2025-12-06', value: 9656.96, units: null, price_per_unit: null, cost_basis: null, currency: 'USD', change_1d: -380.00, change_1d_pct: -3.79, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'API', notes: null },
  
  // HLD_011 - Binance Earn
  { id: 13, entity_id: 'HLD_011', entity_type: 'HOLDING', date: '2025-12-06', value: 809.28, units: null, price_per_unit: null, cost_basis: 1397.30, currency: 'USD', change_1d: -32.00, change_1d_pct: -3.80, unrealized_pnl: -588.02, unrealized_pnl_pct: -42.08, source: 'API', notes: null },
  
  // HLD_012 - Plan 2040
  { id: 14, entity_id: 'HLD_012', entity_type: 'HOLDING', date: '2025-12-06', value: 8244.99, units: null, price_per_unit: null, cost_basis: 7500.00, currency: 'EUR', change_1d: 12.50, change_1d_pct: 0.15, unrealized_pnl: 744.99, unrealized_pnl_pct: 9.93, source: 'IMPORTED', notes: null },
  
  // HLD_013 - PLAN PENSIONES SANTANDER
  { id: 15, entity_id: 'HLD_013', entity_type: 'HOLDING', date: '2025-12-06', value: 9020.29, units: null, price_per_unit: null, cost_basis: 8000.00, currency: 'EUR', change_1d: 15.00, change_1d_pct: 0.17, unrealized_pnl: 1020.29, unrealized_pnl_pct: 12.75, source: 'IMPORTED', notes: null },
  
  // HLD_014 - Credit Card (debt = 0)
  { id: 16, entity_id: 'HLD_014', entity_type: 'HOLDING', date: '2025-12-06', value: 0.00, units: null, price_per_unit: null, cost_basis: null, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: null, unrealized_pnl_pct: null, source: 'IMPORTED', notes: null },

  // ========== POSITION VALUATIONS ==========
  // POS_001 - NVIDIA (sold, units = 0)
  { id: 17, entity_id: 'POS_001', entity_type: 'POSITION', date: '2025-12-06', value: 0.00, units: 0, price_per_unit: 156.67, cost_basis: 0, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: 0, unrealized_pnl_pct: 0, source: 'CALCULATED', notes: 'Position closed. Total realized gain: 1663.21' },
  
  // POS_002 - CrowdStrike (sold, units = 0)
  { id: 18, entity_id: 'POS_002', entity_type: 'POSITION', date: '2025-12-06', value: 0.00, units: 0, price_per_unit: 439.77, cost_basis: 0, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: 0, unrealized_pnl_pct: 0, source: 'CALCULATED', notes: 'Position closed. Total realized gain: 38.91' },
  
  // POS_003 - Banco Santander
  { id: 19, entity_id: 'POS_003', entity_type: 'POSITION', date: '2025-12-06', value: 39845.52, units: 4212, price_per_unit: 9.46, cost_basis: 30284.28, currency: 'EUR', change_1d: 126.36, change_1d_pct: 0.32, unrealized_pnl: 9561.24, unrealized_pnl_pct: 31.57, source: 'API', notes: null },
  { id: 20, entity_id: 'POS_003', entity_type: 'POSITION', date: '2025-12-05', value: 39719.16, units: 4212, price_per_unit: 9.43, cost_basis: 30284.28, currency: 'EUR', change_1d: null, change_1d_pct: null, unrealized_pnl: 9434.88, unrealized_pnl_pct: 31.15, source: 'API', notes: null },
  
  // POS_004 - CaixaBank
  { id: 21, entity_id: 'POS_004', entity_type: 'POSITION', date: '2025-12-06', value: 1168.20, units: 118, price_per_unit: 9.90, cost_basis: 879.10, currency: 'EUR', change_1d: 11.80, change_1d_pct: 1.02, unrealized_pnl: 289.10, unrealized_pnl_pct: 32.89, source: 'API', notes: null },
  
  // POS_005 - Mexedia
  { id: 22, entity_id: 'POS_005', entity_type: 'POSITION', date: '2025-12-06', value: 2982.00, units: 142, price_per_unit: 21.00, cost_basis: 4970.00, currency: 'EUR', change_1d: 0, change_1d_pct: 0, unrealized_pnl: -1988.00, unrealized_pnl_pct: -40.00, source: 'API', notes: null },
  
  // POS_006 - D-Wave
  { id: 23, entity_id: 'POS_006', entity_type: 'POSITION', date: '2025-12-06', value: 7351.20, units: 317, price_per_unit: 23.19, cost_basis: 4990.82, currency: 'EUR', change_1d: 158.50, change_1d_pct: 2.20, unrealized_pnl: 2360.38, unrealized_pnl_pct: 47.29, source: 'API', notes: null },
  
  // POS_007 - Viasat
  { id: 24, entity_id: 'POS_007', entity_type: 'POSITION', date: '2025-12-06', value: 16304.46, units: 543, price_per_unit: 30.03, cost_basis: 15230.88, currency: 'EUR', change_1d: 54.30, change_1d_pct: 0.33, unrealized_pnl: 1073.57, unrealized_pnl_pct: 7.05, source: 'API', notes: null },
  
  // POS_008 - Ethereum (Coinbase)
  { id: 25, entity_id: 'POS_008', entity_type: 'POSITION', date: '2025-12-06', value: 32053.15, units: 10.588954, price_per_unit: 2597.64, cost_basis: -5113.77, currency: 'USD', change_1d: -1250.00, change_1d_pct: -3.75, unrealized_pnl: 37166.92, unrealized_pnl_pct: 91.27, source: 'API', notes: 'Negative cost basis due to prior sales' },
  
  // POS_009 - Bitcoin (Coinbase, sold)
  { id: 26, entity_id: 'POS_009', entity_type: 'POSITION', date: '2025-12-06', value: 0.00, units: 0, price_per_unit: 76784.13, cost_basis: 0, currency: 'USD', change_1d: 0, change_1d_pct: 0, unrealized_pnl: 0, unrealized_pnl_pct: 0, source: 'CALCULATED', notes: 'Position closed. Total realized loss: -62.21' },
  
  // POS_010 - Solana (Binance Spot)
  { id: 27, entity_id: 'POS_010', entity_type: 'POSITION', date: '2025-12-06', value: 21.59, units: 0.16191172, price_per_unit: 114.51, cost_basis: 139.65, currency: 'USD', change_1d: -0.85, change_1d_pct: -3.79, unrealized_pnl: -118.06, unrealized_pnl_pct: -84.54, source: 'API', notes: null },
  
  // POS_013 - Bitcoin (Binance Spot)
  { id: 28, entity_id: 'POS_013', entity_type: 'POSITION', date: '2025-12-06', value: 9610.04, units: 0.10749513, price_per_unit: 76784.13, cost_basis: 4801.66, currency: 'USD', change_1d: -378.00, change_1d_pct: -3.78, unrealized_pnl: 4807.61, unrealized_pnl_pct: 100.12, source: 'API', notes: null },
  
  // POS_014 - EthereumPoW
  { id: 29, entity_id: 'POS_014', entity_type: 'POSITION', date: '2025-12-06', value: 1.10, units: 2.0, price_per_unit: 0.4738, cost_basis: 3.71, currency: 'USD', change_1d: -0.04, change_1d_pct: -3.51, unrealized_pnl: -2.61, unrealized_pnl_pct: -70.35, source: 'API', notes: null },
  
  // POS_016 - Quantstamp
  { id: 30, entity_id: 'POS_016', entity_type: 'POSITION', date: '2025-12-06', value: 9.44, units: 1848.15, price_per_unit: 0.0047, cost_basis: 9.43, currency: 'USD', change_1d: 0.01, change_1d_pct: 0.11, unrealized_pnl: 0.01, unrealized_pnl_pct: 0.11, source: 'API', notes: null },
  
  // POS_017 - Celestia
  { id: 31, entity_id: 'POS_017', entity_type: 'POSITION', date: '2025-12-06', value: 13.44, units: 23.35226326, price_per_unit: 0.4942, cost_basis: 388.82, currency: 'USD', change_1d: -0.52, change_1d_pct: -3.72, unrealized_pnl: -375.38, unrealized_pnl_pct: -96.54, source: 'API', notes: null },
  
  // POS_019 - Solana (Binance Earn)
  { id: 32, entity_id: 'POS_019', entity_type: 'POSITION', date: '2025-12-06', value: 809.28, units: 6.07005465, price_per_unit: 114.51, cost_basis: 1397.30, currency: 'USD', change_1d: -31.85, change_1d_pct: -3.79, unrealized_pnl: -588.02, unrealized_pnl_pct: -42.08, source: 'API', notes: null }
];

// ============================================
// 6. DAILY PORTFOLIO SNAPSHOTS - Following Data Model 1.6
// Fields: id, date, total_assets, total_liabilities, net_worth,
//         investment_value, cash_value, debt_value, change_1d, change_1d_pct,
//         change_mtd, change_ytd, change_ytd_pct, base_currency,
//         holdings_count, positions_count
// ============================================
const PORTFOLIO_SNAPSHOTS_DATA = [
  {
    id: 1,
    date: '2025-12-06',
    total_assets: 1912255.11,
    total_liabilities: 0,
    net_worth: 1912255.11,
    investment_value: 1912255.11,
    cash_value: 0,
    debt_value: 0,
    change_1d: 1474.96,
    change_1d_pct: 0.08,
    change_mtd: 7255.11,
    change_ytd: 362255.11,
    change_ytd_pct: 23.37,
    base_currency: 'EUR',
    holdings_count: 13,
    positions_count: 12
  },
  {
    id: 2,
    date: '2025-12-01',
    total_assets: 1905000.00,
    total_liabilities: 0,
    net_worth: 1905000.00,
    investment_value: 1905000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: 850.00,
    change_1d_pct: 0.04,
    change_mtd: 0,
    change_ytd: 355000.00,
    change_ytd_pct: 22.90,
    base_currency: 'EUR',
    holdings_count: 13,
    positions_count: 12
  },
  {
    id: 3,
    date: '2025-11-01',
    total_assets: 1890000.00,
    total_liabilities: 0,
    net_worth: 1890000.00,
    investment_value: 1890000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: null,
    change_1d_pct: null,
    change_mtd: 0,
    change_ytd: 340000.00,
    change_ytd_pct: 21.94,
    base_currency: 'EUR',
    holdings_count: 13,
    positions_count: 12
  },
  {
    id: 4,
    date: '2025-10-01',
    total_assets: 1850000.00,
    total_liabilities: 0,
    net_worth: 1850000.00,
    investment_value: 1850000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: null,
    change_1d_pct: null,
    change_mtd: 0,
    change_ytd: 300000.00,
    change_ytd_pct: 19.35,
    base_currency: 'EUR',
    holdings_count: 13,
    positions_count: 12
  },
  {
    id: 5,
    date: '2025-09-01',
    total_assets: 1780000.00,
    total_liabilities: 0,
    net_worth: 1780000.00,
    investment_value: 1780000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: null,
    change_1d_pct: null,
    change_mtd: 0,
    change_ytd: 230000.00,
    change_ytd_pct: 14.84,
    base_currency: 'EUR',
    holdings_count: 13,
    positions_count: 11
  },
  {
    id: 6,
    date: '2025-08-01',
    total_assets: 1650000.00,
    total_liabilities: 0,
    net_worth: 1650000.00,
    investment_value: 1650000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: null,
    change_1d_pct: null,
    change_mtd: 0,
    change_ytd: 100000.00,
    change_ytd_pct: 6.45,
    base_currency: 'EUR',
    holdings_count: 12,
    positions_count: 10
  },
  {
    id: 7,
    date: '2025-07-01',
    total_assets: 1550000.00,
    total_liabilities: 0,
    net_worth: 1550000.00,
    investment_value: 1550000.00,
    cash_value: 0,
    debt_value: 0,
    change_1d: null,
    change_1d_pct: null,
    change_mtd: 0,
    change_ytd: 0,
    change_ytd_pct: 0,
    base_currency: 'EUR',
    holdings_count: 11,
    positions_count: 10
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================

// Get latest valuation for an entity (holding or position)
function getLatestValuation(entityId) {
  const vals = VALUATIONS_DATA.filter(v => v.entity_id === entityId);
  if (vals.length === 0) return null;
  return vals.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
}

// Get valuation history for an entity
function getValuationHistory(entityId) {
  return VALUATIONS_DATA.filter(v => v.entity_id === entityId)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

// Get total value of a holding from valuations
function getHoldingValue(holdingId) {
  const valuation = getLatestValuation(holdingId);
  return valuation ? valuation.value : 0;
}

// Get current price for a position from latest valuation
function getCurrentPrice(positionId) {
  const valuation = getLatestValuation(positionId);
  return valuation ? valuation.price_per_unit : 0;
}

// Get position units from latest valuation
function getPositionUnits(positionId) {
  const valuation = getLatestValuation(positionId);
  return valuation ? valuation.units : 0;
}

// Get type label from enum key
function getTypeLabel(type) {
  const labels = {
    'bankAccounts': 'Bank Accounts',
    'securitiesPortfolios': 'Securities',
    'investmentFunds': 'Investment Funds',
    'managedPensionFunds': 'Pension Funds',
    'residential': 'Residential',
    'exchange': 'Exchange',
    'creditCards': 'Credit Cards',
    'fundsBrokersNBanks': 'Funds & Banks',
    'realEstate': 'Real Estate',
    'crypto': 'Crypto',
    'retirementPlans': 'Retirement',
    'investment': 'Investment',
    'cash': 'Cash',
    'debt': 'Debt'
  };
  return labels[type] || type;
}

// Get classes for a level
function getClassesForLevel(level) {
  const classes = {
    investment: {
      fundsBrokersNBanks: { label: 'Funds, Brokers & Banks' },
      realEstate: { label: 'Real Estate' },
      crypto: { label: 'Crypto' },
      retirementPlans: { label: 'Retirement Plans' }
    },
    cash: {
      bankAccounts: { label: 'Bank Accounts' }
    },
    debt: {
      creditCards: { label: 'Credit Cards' },
      loans: { label: 'Loans' },
      mortgages: { label: 'Mortgages' }
    }
  };
  return classes[level] || {};
}

// Get types for a class
function getTypesForClass(level, classKey) {
  const types = {
    investment: {
      fundsBrokersNBanks: ['bankAccounts', 'securitiesPortfolios', 'investmentFunds'],
      realEstate: ['residential', 'commercial'],
      crypto: ['exchange', 'wallet'],
      retirementPlans: ['managedPensionFunds', 'selfManagedPensionFunds']
    },
    cash: {
      bankAccounts: ['checking', 'savings']
    },
    debt: {
      creditCards: ['creditCards'],
      loans: ['personalLoans', 'autoLoans'],
      mortgages: ['fixedRate', 'variableRate']
    }
  };
  return types[level]?.[classKey] || [];
}
