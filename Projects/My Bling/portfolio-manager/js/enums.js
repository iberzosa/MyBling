// ============================================
// ENUMERATIONS - Investment Types Hierarchy
// ============================================

const ENUMS = {
  // Level > Class > Type hierarchy
  levels: {
    investment: {
      label: 'Investment',
      icon: 'trending-up',
      color: '#30d158',
      classes: {
        fundsBrokersNBanks: {
          label: 'Funds, Brokers & Banks',
          types: ['securitiesPortfolios', 'bankAccounts', 'currentAccounts', 'privateEquityFunds', 'ventureCapitalFunds', 'hedgeFunds', 'structuredProducts', 'other']
        },
        crypto: {
          label: 'Cryptocurrency',
          types: ['exchange', 'wallet', 'advancedExchange', 'other']
        },
        luxuryAssets: {
          label: 'Luxury Assets',
          types: ['jewelleryNWatches', 'carsNBoats', 'artNNFTs', 'wine', 'other']
        },
        commodities: {
          label: 'Commodities',
          types: ['preciousMetals', 'other']
        },
        privateCompanies: {
          label: 'Private Companies',
          types: ['privateCompanyShares', 'privateLoans', 'other']
        },
        realEstate: {
          label: 'Real Estate',
          types: ['residential', 'commercial', 'land', 'other']
        },
        retirementPlans: {
          label: 'Retirement Plans',
          types: ['managedPensionFunds', 'selfDirectedSchemes', 'other']
        },
        other: {
          label: 'Other',
          types: ['vehicles', 'other']
        }
      }
    },
    cash: {
      label: 'Cash',
      icon: 'dollar-sign',
      color: '#0a84ff',
      classes: {
        cash: {
          label: 'Cash',
          types: ['currentAccounts', 'notesNCoins', 'bankAccounts', 'other']
        }
      }
    },
    debt: {
      label: 'Debt',
      icon: 'credit-card',
      color: '#ff453a',
      classes: {
        mortgages: {
          label: 'Mortgages',
          types: ['mortgages', 'other']
        },
        creditCards: {
          label: 'Credit Cards',
          types: ['creditCards', 'other']
        },
        personalLoans: {
          label: 'Personal Loans',
          types: ['studentLoans', 'carLoans', 'consumerLoans', 'other']
        },
        other: {
          label: 'Other',
          types: ['other']
        }
      }
    }
  },

  // Type labels for display
  typeLabels: {
    // Investment types
    securitiesPortfolios: 'Securities Portfolios',
    bankAccounts: 'Bank Accounts',
    currentAccounts: 'Current Accounts',
    privateEquityFunds: 'Private Equity Funds',
    ventureCapitalFunds: 'Venture Capital Funds',
    hedgeFunds: 'Hedge Funds',
    structuredProducts: 'Structured Products',
    exchange: 'Exchange',
    wallet: 'Wallet',
    advancedExchange: 'Advanced Exchange',
    jewelleryNWatches: 'Jewellery & Watches',
    carsNBoats: 'Cars & Boats',
    artNNFTs: 'Art & NFTs',
    wine: 'Wine',
    preciousMetals: 'Precious Metals',
    privateCompanyShares: 'Private Company Shares',
    privateLoans: 'Private Loans',
    residential: 'Residential',
    commercial: 'Commercial',
    land: 'Land',
    managedPensionFunds: 'Managed Pension Funds',
    selfDirectedSchemes: 'Self-Directed Schemes',
    vehicles: 'Vehicles',
    // Cash types
    notesNCoins: 'Notes & Coins',
    // Debt types
    mortgages: 'Mortgages',
    creditCards: 'Credit Cards',
    studentLoans: 'Student Loans',
    carLoans: 'Car Loans',
    consumerLoans: 'Consumer Loans',
    other: 'Other'
  },

  // Holding transaction types
  holdingTransactionTypes: {
    DEPOSIT: { label: 'Deposit', color: '#30d158', icon: 'arrow-down-circle' },
    WITHDRAWAL: { label: 'Withdrawal', color: '#ff453a', icon: 'arrow-up-circle' },
    INCOME: { label: 'Income', color: '#0a84ff', icon: 'plus-circle' },
    EXPENSE: { label: 'Expense', color: '#ff9f0a', icon: 'minus-circle' }
  },

  // Position transaction types
  positionTransactionTypes: {
    BUY: { label: 'Buy', color: '#30d158', icon: 'shopping-cart' },
    SELL: { label: 'Sell', color: '#ff453a', icon: 'tag' },
    INCOME: { label: 'Income', color: '#0a84ff', icon: 'dollar-sign' },
    'CORP.ACTION': { label: 'Corp. Action', color: '#bf5af2', icon: 'zap' }
  },

  // Common currencies
  currencies: ['USD', 'EUR', 'GBP', 'CHF', 'JPY', 'CAD', 'AUD', 'CNY', 'BTC', 'ETH']
};

// Get classes for a given level
function getClassesForLevel(level) {
  return ENUMS.levels[level]?.classes || {};
}

// Get types for a given level and class
function getTypesForClass(level, classKey) {
  return ENUMS.levels[level]?.classes[classKey]?.types || [];
}

// Get formatted label for type
function getTypeLabel(type) {
  return ENUMS.typeLabels[type] || type;
}

// Get level color
function getLevelColor(level) {
  return ENUMS.levels[level]?.color || '#888';
}

// Export for use in other modules
window.ENUMS = ENUMS;
window.getClassesForLevel = getClassesForLevel;
window.getTypesForClass = getTypesForClass;
window.getTypeLabel = getTypeLabel;
window.getLevelColor = getLevelColor;
