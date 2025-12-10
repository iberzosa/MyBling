// ============================================
// MAIN APPLICATION v2 - Portfolio Manager
// Updated for new data model with trend charts
// ============================================

// Application State
const AppState = {
  holdings: [...HOLDINGS_DATA],
  positions: [...POSITIONS_DATA],
  holdingTransactions: [...HOLDING_TRANSACTIONS_DATA],
  positionTransactions: [...POSITION_TRANSACTIONS_DATA],
  valuations: [...VALUATIONS_DATA],
  portfolioSnapshots: [...PORTFOLIO_SNAPSHOTS_DATA],
  currentView: 'dashboard',
  selectedHolding: null,
  selectedPosition: null,
  nextIds: {
    holding: 9,
    position: 13,
    holdingTx: 15,
    positionTx: 16,
    valuation: VALUATIONS_DATA.length + 1
  }
};

// Save to localStorage
function saveState() {
  localStorage.setItem('portfolioManagerV2', JSON.stringify({
    holdings: AppState.holdings,
    positions: AppState.positions,
    holdingTransactions: AppState.holdingTransactions,
    positionTransactions: AppState.positionTransactions,
    nextIds: AppState.nextIds
  }));
}

// Load from localStorage
function loadState() {
  const saved = localStorage.getItem('portfolioManagerV2');
  if (saved) {
    const data = JSON.parse(saved);
    AppState.holdings = data.holdings || AppState.holdings;
    AppState.positions = data.positions || AppState.positions;
    AppState.holdingTransactions = data.holdingTransactions || AppState.holdingTransactions;
    AppState.positionTransactions = data.positionTransactions || AppState.positionTransactions;
    AppState.nextIds = data.nextIds || AppState.nextIds;
  }
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  setupNavigation();
  renderDashboard();
  
  // Set last updated
  const lastUpdated = document.getElementById('last-updated');
  if (lastUpdated) {
    lastUpdated.textContent = new Date().toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }
});

// Navigation
function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      if (view) navigateTo(view);
    });
  });
}

function navigateTo(view) {
  AppState.currentView = view;
  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  document.querySelector(`[data-view="${view}"]`)?.classList.add('active');
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  document.getElementById(`${view}-view`)?.classList.add('active');
  
  switch(view) {
    case 'dashboard': renderDashboard(); break;
    case 'holdings': renderHoldings(); break;
    case 'positions': renderPositions(); break;
    case 'transactions': renderTransactions(); break;
    case 'valuations': renderValuationsView(); break;
  }
}

// ============================================
// DASHBOARD with Trend Charts
// ============================================
function renderDashboard() {
  const stats = calculateDashboardStats();
  
  document.getElementById('total-net-worth').innerHTML = formatCurrency(stats.netWorth);
  document.getElementById('total-assets').innerHTML = formatCurrency(stats.totalAssets);
  document.getElementById('total-liabilities').innerHTML = formatCurrency(stats.totalLiabilities);
  document.getElementById('total-positions').textContent = AppState.positions.length;
  
  // Calculate change from 6 months ago
  const firstSnapshot = AppState.portfolioSnapshots[0];
  const lastSnapshot = AppState.portfolioSnapshots[AppState.portfolioSnapshots.length - 1];
  if (firstSnapshot && lastSnapshot) {
    const change = lastSnapshot.net_worth - firstSnapshot.net_worth;
    const changePct = ((lastSnapshot.net_worth / firstSnapshot.net_worth) - 1) * 100;
    const changeEl = document.getElementById('net-worth-change');
    if (changeEl) {
      changeEl.className = `stat-change ${change >= 0 ? 'positive' : 'negative'}`;
      changeEl.innerHTML = `
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          ${change >= 0 
            ? '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>' 
            : '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>'}
        </svg>
        ${change >= 0 ? '+' : ''}${formatCurrency(change)} (${changePct.toFixed(1)}%) 6mo
      `;
    }
  }
  
  renderAllocationChart(stats.allocation);
  renderTopHoldings(stats.topHoldings);
  renderRecentTransactions();
  
  // Render trend charts
  setTimeout(() => {
    initializeCharts();
  }, 100);
}

function calculateDashboardStats() {
  let totalAssets = 0;
  let totalLiabilities = 0;
  const allocation = { investment: 0, cash: 0, debt: 0 };
  const holdingValues = [];

  AppState.holdings.forEach(h => {
    const value = getHoldingValue(h.holding_id);
    const valueUSD = value * (h.holding_currency === 'EUR' ? EXCHANGE_RATES.EUR : 1);
    
    if (h.level === 'debt') {
      totalLiabilities += valueUSD;
      allocation.debt += valueUSD;
    } else {
      totalAssets += valueUSD;
      allocation[h.level] += valueUSD;
    }
    
    holdingValues.push({ ...h, currentValue: valueUSD, currency: 'USD' });
  });
  
  const netWorth = totalAssets - totalLiabilities;
  const topHoldings = holdingValues
    .filter(h => h.level !== 'debt')
    .sort((a, b) => b.currentValue - a.currentValue)
    .slice(0, 5);
  
  return { netWorth, totalAssets, totalLiabilities, allocation, topHoldings };
}

function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { 
    month: 'short', day: 'numeric', year: 'numeric' 
  });
}

function renderAllocationChart(allocation) {
  const total = allocation.investment + allocation.cash;
  const container = document.getElementById('allocation-list');
  if (!container) return;
  
  const items = [
    { key: 'investment', label: 'Investments', value: allocation.investment, color: '#28a745' },
    { key: 'cash', label: 'Cash', value: allocation.cash, color: '#17a2b8' },
    { key: 'debt', label: 'Debt', value: allocation.debt, color: '#dc3545' }
  ];
  
  container.innerHTML = items.map(item => {
    const percent = total > 0 ? (item.value / total * 100) : 0;
    return `
      <div class="allocation-item">
        <div class="allocation-color" style="background: ${item.color}"></div>
        <div class="allocation-info">
          <div class="allocation-name">${item.label}</div>
          <div class="allocation-bar">
            <div class="allocation-bar-fill" style="width: ${percent}%; background: ${item.color}"></div>
          </div>
        </div>
        <div class="allocation-value">
          ${formatCurrency(item.value)}
          <span class="allocation-percent">${percent.toFixed(1)}%</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderTopHoldings(holdings) {
  const tbody = document.getElementById('top-holdings-body');
  if (!tbody) return;
  
  tbody.innerHTML = holdings.map(h => `
    <tr>
      <td>
        <span class="cell-badge ${h.level}">${h.level}</span>
      </td>
      <td><strong>${h.name}</strong></td>
      <td>${getTypeLabel(h.type)}</td>
      <td class="cell-value">${formatCurrency(h.currentValue)}</td>
    </tr>
  `).join('');
}

function renderRecentTransactions() {
  const allTx = [
    ...AppState.holdingTransactions.map(t => ({ ...t, txType: 'holding' })),
    ...AppState.positionTransactions.map(t => ({ ...t, txType: 'position' }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  
  const tbody = document.getElementById('recent-tx-body');
  if (!tbody) return;
  
  tbody.innerHTML = allTx.map(tx => {
    const typeClass = tx.type.toLowerCase().replace('.', '-');
    const name = tx.txType === 'holding' 
      ? AppState.holdings.find(h => h.holding_id === tx.holding_id)?.name
      : AppState.positions.find(p => p.position_id === tx.position_id)?.ticker;
    return `
      <tr>
        <td>${formatDate(tx.date)}</td>
        <td><strong>${name || 'N/A'}</strong></td>
        <td><span class="tx-${typeClass}">${tx.type}</span></td>
        <td class="cell-value">${formatCurrency(tx.amount, tx.currency)}</td>
      </tr>
    `;
  }).join('');
}

// ============================================
// HOLDINGS CRUD
// ============================================
function renderHoldings() {
  const tbody = document.getElementById('holdings-body');
  if (!tbody) return;
  
  tbody.innerHTML = AppState.holdings.map(h => {
    const value = getHoldingValue(h.holding_id);
    const valueUSD = value * (h.holding_currency === 'EUR' ? EXCHANGE_RATES.EUR : 1);
    return `
      <tr>
        <td><code>${h.holding_id}</code></td>
        <td><strong>${h.name}</strong></td>
        <td><span class="cell-badge ${h.level}">${h.level}</span></td>
        <td>${getTypeLabel(h.class)}</td>
        <td>${getTypeLabel(h.type)}</td>
        <td><span class="currency-badge">${h.holding_currency}</span></td>
        <td class="cell-value">${formatCurrency(valueUSD)}</td>
        <td class="cell-actions">
          <button class="action-btn" onclick="editHolding('${h.holding_id}')" title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-btn" onclick="viewHoldingDetails('${h.holding_id}')" title="Details">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </button>
          <button class="action-btn delete" onclick="deleteHolding('${h.holding_id}')" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
  
  updateHoldingsCount();
}

function updateHoldingsCount() {
  const badge = document.querySelector('[data-view="holdings"] .nav-badge');
  if (badge) badge.textContent = AppState.holdings.length;
}

function showHoldingModal(holding = null) {
  const modal = document.getElementById('holding-modal');
  const title = document.getElementById('holding-modal-title');
  const form = document.getElementById('holding-form');
  
  if (!modal) return;
  
  title.textContent = holding ? 'Edit Holding' : 'Add Holding';
  form.reset();
  
  if (holding) {
    document.getElementById('holding-id').value = holding.holding_id;
    document.getElementById('holding-name').value = holding.name;
    document.getElementById('holding-level').value = holding.level;
    updateClassOptions(holding.level, holding.class);
    updateTypeOptions(holding.level, holding.class, holding.type);
    document.getElementById('holding-currency').value = holding.holding_currency;
    document.getElementById('holding-notes').value = holding.notes || '';
  } else {
    document.getElementById('holding-id').value = '';
    document.getElementById('holding-level').value = 'investment';
    updateClassOptions('investment');
    updateTypeOptions('investment', 'fundsBrokersNBanks');
  }
  
  modal.classList.add('active');
}

function closeHoldingModal() {
  document.getElementById('holding-modal')?.classList.remove('active');
}

function updateClassOptions(level, selectedClass = null) {
  const classSelect = document.getElementById('holding-class');
  if (!classSelect) return;
  
  const classes = getClassesForLevel(level);
  classSelect.innerHTML = Object.entries(classes).map(([key, val]) => 
    `<option value="${key}" ${key === selectedClass ? 'selected' : ''}>${val.label}</option>`
  ).join('');
  
  if (!selectedClass) updateTypeOptions(level, Object.keys(classes)[0]);
}

function updateTypeOptions(level, classKey, selectedType = null) {
  const typeSelect = document.getElementById('holding-type');
  if (!typeSelect) return;
  
  const types = getTypesForClass(level, classKey);
  typeSelect.innerHTML = types.map(type => 
    `<option value="${type}" ${type === selectedType ? 'selected' : ''}>${getTypeLabel(type)}</option>`
  ).join('');
}

function saveHolding() {
  const id = document.getElementById('holding-id').value;
  const holdingData = {
    holding_id: id || `HLD_${String(AppState.nextIds.holding++).padStart(3, '0')}`,
    name: document.getElementById('holding-name').value,
    level: document.getElementById('holding-level').value,
    class: document.getElementById('holding-class').value,
    type: document.getElementById('holding-type').value,
    holding_currency: document.getElementById('holding-currency').value,
    notes: document.getElementById('holding-notes').value
  };
  
  if (id) {
    const idx = AppState.holdings.findIndex(h => h.holding_id === id);
    if (idx !== -1) AppState.holdings[idx] = holdingData;
  } else {
    AppState.holdings.push(holdingData);
  }
  
  saveState();
  closeHoldingModal();
  renderHoldings();
  showToast('Holding saved successfully', 'success');
}

function editHolding(id) {
  const holding = AppState.holdings.find(h => h.holding_id === id);
  if (holding) showHoldingModal(holding);
}

function deleteHolding(id) {
  if (confirm('Delete this holding and all associated data?')) {
    AppState.holdings = AppState.holdings.filter(h => h.holding_id !== id);
    AppState.positions = AppState.positions.filter(p => p.holding_id !== id);
    AppState.holdingTransactions = AppState.holdingTransactions.filter(t => t.holding_id !== id);
    saveState();
    renderHoldings();
    showToast('Holding deleted', 'success');
  }
}

function viewHoldingDetails(id) {
  AppState.selectedHolding = id;
  navigateTo('positions');
}

// ============================================
// POSITIONS CRUD
// ============================================
function renderPositions() {
  const filterHolding = AppState.selectedHolding;
  let positions = filterHolding 
    ? AppState.positions.filter(p => p.holding_id === filterHolding)
    : AppState.positions;
  
  const filter = document.getElementById('position-filter');
  if (filter) {
    filter.innerHTML = `<option value="">All Holdings</option>` +
      AppState.holdings.filter(h => h.level === 'investment').map(h => 
        `<option value="${h.holding_id}" ${h.holding_id === filterHolding ? 'selected' : ''}>${h.name}</option>`
      ).join('');
  }
  
  const tbody = document.getElementById('positions-body');
  if (!tbody) return;
  
  tbody.innerHTML = positions.map(p => {
    const holdings = POSITION_HOLDINGS[p.position_id] || { units: 0, costBasis: 0 };
    const val = getLatestValuation(p.position_id);
    const marketValue = val?.value || 0;
    const gainLoss = marketValue - holdings.costBasis;
    const gainLossPercent = holdings.costBasis > 0 ? (gainLoss / holdings.costBasis * 100) : 0;
    const holding = AppState.holdings.find(h => h.holding_id === p.holding_id);
    
    return `
      <tr>
        <td><span class="cell-ticker">${p.ticker}</span></td>
        <td><strong>${p.name}</strong></td>
        <td>${holding?.name || 'N/A'}</td>
        <td class="cell-value">${holdings.units.toFixed(4)}</td>
        <td class="cell-value">${formatCurrency(val?.price_per_unit || 0, p.currency)}</td>
        <td class="cell-value">${formatCurrency(marketValue, p.currency)}</td>
        <td class="cell-value ${gainLoss >= 0 ? 'cell-positive' : 'cell-negative'}">
          ${gainLoss >= 0 ? '+' : ''}${formatCurrency(gainLoss, p.currency)} (${gainLossPercent.toFixed(1)}%)
        </td>
        <td class="cell-actions">
          <button class="action-btn" onclick="editPosition('${p.position_id}')" title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-btn delete" onclick="deletePosition('${p.position_id}')" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
  
  updatePositionsCount();
}

function updatePositionsCount() {
  const badge = document.querySelector('[data-view="positions"] .nav-badge');
  if (badge) badge.textContent = AppState.positions.length;
}

function filterPositions() {
  AppState.selectedHolding = document.getElementById('position-filter')?.value || null;
  renderPositions();
}

function showPositionModal(position = null) {
  const modal = document.getElementById('position-modal');
  if (!modal) return;
  
  const title = document.getElementById('position-modal-title');
  const form = document.getElementById('position-form');
  
  const holdingSelect = document.getElementById('position-holding');
  holdingSelect.innerHTML = AppState.holdings.filter(h => h.level === 'investment').map(h => 
    `<option value="${h.holding_id}">${h.name}</option>`
  ).join('');
  
  title.textContent = position ? 'Edit Position' : 'Add Position';
  form.reset();
  
  if (position) {
    document.getElementById('position-id').value = position.position_id;
    document.getElementById('position-holding').value = position.holding_id;
    document.getElementById('position-ticker').value = position.ticker;
    document.getElementById('position-name').value = position.name || '';
    document.getElementById('position-currency').value = position.currency;
  } else {
    document.getElementById('position-id').value = '';
    if (AppState.selectedHolding) {
      document.getElementById('position-holding').value = AppState.selectedHolding;
    }
  }
  
  modal.classList.add('active');
}

function closePositionModal() {
  document.getElementById('position-modal')?.classList.remove('active');
}

function savePosition() {
  const id = document.getElementById('position-id').value;
  const positionData = {
    position_id: id || `POS_${String(AppState.nextIds.position++).padStart(3, '0')}`,
    holding_id: document.getElementById('position-holding').value,
    ticker: document.getElementById('position-ticker').value.toUpperCase(),
    name: document.getElementById('position-name').value,
    currency: document.getElementById('position-currency').value
  };
  
  if (id) {
    const idx = AppState.positions.findIndex(p => p.position_id === id);
    if (idx !== -1) AppState.positions[idx] = positionData;
  } else {
    AppState.positions.push(positionData);
  }
  
  saveState();
  closePositionModal();
  renderPositions();
  showToast('Position saved', 'success');
}

function editPosition(id) {
  const position = AppState.positions.find(p => p.position_id === id);
  if (position) showPositionModal(position);
}

function deletePosition(id) {
  if (confirm('Delete this position?')) {
    AppState.positions = AppState.positions.filter(p => p.position_id !== id);
    AppState.positionTransactions = AppState.positionTransactions.filter(t => t.position_id !== id);
    saveState();
    renderPositions();
    showToast('Position deleted', 'success');
  }
}

// ============================================
// TRANSACTIONS
// ============================================
function renderTransactions() {
  renderHoldingTransactions();
  renderPositionTransactions();
}

function renderHoldingTransactions() {
  const tbody = document.getElementById('holding-tx-body');
  if (!tbody) return;
  
  const txs = [...AppState.holdingTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  tbody.innerHTML = txs.map(tx => {
    const holding = AppState.holdings.find(h => h.holding_id === tx.holding_id);
    const typeClass = tx.type.toLowerCase();
    return `
      <tr>
        <td>${formatDate(tx.date)}</td>
        <td><strong>${holding?.name || tx.holding_id}</strong></td>
        <td><span class="tx-${typeClass}">${tx.type}</span></td>
        <td class="cell-value">${formatCurrency(tx.amount, tx.currency)}</td>
        <td>${tx.notes || '-'}</td>
        <td class="cell-actions">
          <button class="action-btn" onclick="editHoldingTx(${tx.id})" title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-btn delete" onclick="deleteHoldingTx(${tx.id})" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderPositionTransactions() {
  const tbody = document.getElementById('position-tx-body');
  if (!tbody) return;
  
  const txs = [...AppState.positionTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  tbody.innerHTML = txs.map(tx => {
    const position = AppState.positions.find(p => p.position_id === tx.position_id);
    const typeClass = tx.type.toLowerCase().replace('.', '-');
    return `
      <tr>
        <td>${formatDate(tx.date)}</td>
        <td><span class="cell-ticker">${position?.ticker || tx.position_id}</span></td>
        <td><span class="tx-${typeClass}">${tx.type}</span></td>
        <td class="cell-value">${tx.units || '-'}</td>
        <td class="cell-value">${tx.price_per_unit ? formatCurrency(tx.price_per_unit, tx.currency) : '-'}</td>
        <td class="cell-value">${formatCurrency(tx.amount, tx.currency)}</td>
        <td>${tx.notes || '-'}</td>
        <td class="cell-actions">
          <button class="action-btn" onclick="editPositionTx(${tx.id})" title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="action-btn delete" onclick="deletePositionTx(${tx.id})" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// Transaction modals and CRUD (similar to before)
function showHoldingTxModal(tx = null) {
  const modal = document.getElementById('holding-tx-modal');
  if (!modal) return;
  
  const holdingSelect = document.getElementById('htx-holding');
  holdingSelect.innerHTML = AppState.holdings.map(h => 
    `<option value="${h.holding_id}">${h.name}</option>`
  ).join('');
  
  document.getElementById('holding-tx-modal-title').textContent = tx ? 'Edit Transaction' : 'Add Transaction';
  document.getElementById('holding-tx-form').reset();
  
  if (tx) {
    document.getElementById('htx-id').value = tx.id;
    document.getElementById('htx-holding').value = tx.holding_id;
    document.getElementById('htx-date').value = tx.date;
    document.getElementById('htx-type').value = tx.type;
    document.getElementById('htx-amount').value = tx.amount;
    document.getElementById('htx-currency').value = tx.currency;
    document.getElementById('htx-notes').value = tx.notes || '';
  } else {
    document.getElementById('htx-id').value = '';
    document.getElementById('htx-date').value = new Date().toISOString().split('T')[0];
  }
  
  modal.classList.add('active');
}

function closeHoldingTxModal() {
  document.getElementById('holding-tx-modal')?.classList.remove('active');
}

function saveHoldingTx() {
  const id = document.getElementById('htx-id').value;
  const txData = {
    id: id ? parseInt(id) : AppState.nextIds.holdingTx++,
    holding_id: document.getElementById('htx-holding').value,
    date: document.getElementById('htx-date').value,
    type: document.getElementById('htx-type').value,
    amount: parseFloat(document.getElementById('htx-amount').value),
    currency: document.getElementById('htx-currency').value,
    notes: document.getElementById('htx-notes').value
  };
  
  if (id) {
    const idx = AppState.holdingTransactions.findIndex(t => t.id === parseInt(id));
    if (idx !== -1) AppState.holdingTransactions[idx] = txData;
  } else {
    AppState.holdingTransactions.push(txData);
  }
  
  saveState();
  closeHoldingTxModal();
  renderHoldingTransactions();
  showToast('Transaction saved', 'success');
}

function editHoldingTx(id) {
  const tx = AppState.holdingTransactions.find(t => t.id === id);
  if (tx) showHoldingTxModal(tx);
}

function deleteHoldingTx(id) {
  if (confirm('Delete this transaction?')) {
    AppState.holdingTransactions = AppState.holdingTransactions.filter(t => t.id !== id);
    saveState();
    renderHoldingTransactions();
    showToast('Transaction deleted', 'success');
  }
}

// Position transactions (similar pattern)
function showPositionTxModal(tx = null) {
  const modal = document.getElementById('position-tx-modal');
  if (!modal) return;
  
  const positionSelect = document.getElementById('ptx-position');
  positionSelect.innerHTML = AppState.positions.map(p => 
    `<option value="${p.position_id}">${p.ticker} - ${p.name}</option>`
  ).join('');
  
  document.getElementById('position-tx-modal-title').textContent = tx ? 'Edit Transaction' : 'Add Transaction';
  document.getElementById('position-tx-form').reset();
  
  if (tx) {
    document.getElementById('ptx-id').value = tx.id;
    document.getElementById('ptx-position').value = tx.position_id;
    document.getElementById('ptx-date').value = tx.date;
    document.getElementById('ptx-type').value = tx.type;
    document.getElementById('ptx-units').value = tx.units || '';
    document.getElementById('ptx-price').value = tx.price_per_unit || '';
    document.getElementById('ptx-amount').value = tx.amount;
    document.getElementById('ptx-currency').value = tx.currency;
    document.getElementById('ptx-notes').value = tx.notes || '';
  } else {
    document.getElementById('ptx-id').value = '';
    document.getElementById('ptx-date').value = new Date().toISOString().split('T')[0];
  }
  
  modal.classList.add('active');
}

function closePositionTxModal() {
  document.getElementById('position-tx-modal')?.classList.remove('active');
}

function savePositionTx() {
  const id = document.getElementById('ptx-id').value;
  const txData = {
    id: id ? parseInt(id) : AppState.nextIds.positionTx++,
    position_id: document.getElementById('ptx-position').value,
    date: document.getElementById('ptx-date').value,
    type: document.getElementById('ptx-type').value,
    units: parseFloat(document.getElementById('ptx-units').value) || 0,
    price_per_unit: parseFloat(document.getElementById('ptx-price').value) || 0,
    amount: parseFloat(document.getElementById('ptx-amount').value),
    currency: document.getElementById('ptx-currency').value,
    notes: document.getElementById('ptx-notes').value
  };
  
  if (id) {
    const idx = AppState.positionTransactions.findIndex(t => t.id === parseInt(id));
    if (idx !== -1) AppState.positionTransactions[idx] = txData;
  } else {
    AppState.positionTransactions.push(txData);
  }
  
  saveState();
  closePositionTxModal();
  renderPositionTransactions();
  showToast('Transaction saved', 'success');
}

function editPositionTx(id) {
  const tx = AppState.positionTransactions.find(t => t.id === id);
  if (tx) showPositionTxModal(tx);
}

function deletePositionTx(id) {
  if (confirm('Delete this transaction?')) {
    AppState.positionTransactions = AppState.positionTransactions.filter(t => t.id !== id);
    saveState();
    renderPositionTransactions();
    showToast('Transaction deleted', 'success');
  }
}

// ============================================
// VALUATIONS VIEW
// ============================================
function renderValuationsView() {
  const tbody = document.getElementById('valuations-body');
  if (!tbody) return;
  
  // Get latest valuations per entity
  const latestVals = new Map();
  AppState.valuations.forEach(v => {
    const existing = latestVals.get(v.entity_id);
    if (!existing || new Date(v.date) > new Date(existing.date)) {
      latestVals.set(v.entity_id, v);
    }
  });
  
  const vals = Array.from(latestVals.values()).sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );
  
  tbody.innerHTML = vals.map(v => {
    const isPosition = v.entity_type === 'POSITION';
    const entity = isPosition
      ? AppState.positions.find(p => p.position_id === v.entity_id)
      : AppState.holdings.find(h => h.holding_id === v.entity_id);
    const entityName = isPosition ? entity?.ticker : entity?.name;
    
    return `
      <tr>
        <td>${formatDate(v.date)}</td>
        <td><strong>${entityName || v.entity_id}</strong></td>
        <td>${v.entity_type}</td>
        <td class="cell-value">${formatCurrency(v.value, v.currency)}</td>
        <td class="cell-value ${(v.change_1d || 0) >= 0 ? 'cell-positive' : 'cell-negative'}">
          ${v.change_1d ? (v.change_1d >= 0 ? '+' : '') + formatCurrency(v.change_1d) : '-'}
        </td>
        <td class="cell-value ${(v.unrealized_pnl || 0) >= 0 ? 'cell-positive' : 'cell-negative'}">
          ${v.unrealized_pnl ? (v.unrealized_pnl >= 0 ? '+' : '') + v.unrealized_pnl_pct?.toFixed(1) + '%' : '-'}
        </td>
        <td>${v.source || '-'}</td>
      </tr>
    `;
  }).join('');
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success' ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' : 
        '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
    </svg>
    <span class="toast-message">${message}</span>
  `;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Reset data
function resetData() {
  if (confirm('Reset all data to default?')) {
    localStorage.removeItem('portfolioManagerV2');
    location.reload();
  }
}

// Make functions globally available
window.navigateTo = navigateTo;
window.showHoldingModal = showHoldingModal;
window.closeHoldingModal = closeHoldingModal;
window.saveHolding = saveHolding;
window.editHolding = editHolding;
window.deleteHolding = deleteHolding;
window.viewHoldingDetails = viewHoldingDetails;
window.updateClassOptions = updateClassOptions;
window.updateTypeOptions = updateTypeOptions;
window.showPositionModal = showPositionModal;
window.closePositionModal = closePositionModal;
window.savePosition = savePosition;
window.editPosition = editPosition;
window.deletePosition = deletePosition;
window.filterPositions = filterPositions;
window.showHoldingTxModal = showHoldingTxModal;
window.closeHoldingTxModal = closeHoldingTxModal;
window.saveHoldingTx = saveHoldingTx;
window.editHoldingTx = editHoldingTx;
window.deleteHoldingTx = deleteHoldingTx;
window.showPositionTxModal = showPositionTxModal;
window.closePositionTxModal = closePositionTxModal;
window.savePositionTx = savePositionTx;
window.editPositionTx = editPositionTx;
window.deletePositionTx = deletePositionTx;
window.resetData = resetData;
