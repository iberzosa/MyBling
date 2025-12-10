// ============================================
// CHART.JS INTEGRATION - Portfolio Visualization
// Works with real imported CSV data
// ============================================

// Chart color palette - Appgile brand colors
const CHART_COLORS = {
  primary: '#7445AD',
  primaryLight: 'rgba(116, 69, 173, 0.3)',
  success: '#28a745',
  successLight: 'rgba(40, 167, 69, 0.3)',
  danger: '#dc3545',
  dangerLight: 'rgba(220, 53, 69, 0.3)',
  info: '#17a2b8',
  infoLight: 'rgba(23, 162, 184, 0.3)',
  warning: '#ffc107',
  warningLight: 'rgba(255, 193, 7, 0.3)',
  purple: '#8E5DC4',
  purpleLight: 'rgba(142, 93, 196, 0.3)'
};

// Position colors for multi-line charts
const POSITION_COLORS = [
  { border: '#7445AD', bg: 'rgba(116, 69, 173, 0.2)' },  // Appgile purple
  { border: '#28a745', bg: 'rgba(40, 167, 69, 0.2)' },   // Green
  { border: '#17a2b8', bg: 'rgba(23, 162, 184, 0.2)' },  // Cyan
  { border: '#ffc107', bg: 'rgba(255, 193, 7, 0.2)' },   // Yellow
  { border: '#dc3545', bg: 'rgba(220, 53, 69, 0.2)' },   // Red
  { border: '#6610f2', bg: 'rgba(102, 16, 242, 0.2)' },  // Indigo
  { border: '#fd7e14', bg: 'rgba(253, 126, 20, 0.2)' },  // Orange
  { border: '#20c997', bg: 'rgba(32, 201, 151, 0.2)' }   // Teal
];

// Common chart options
const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    legend: {
      position: 'top',
      labels: {
        usePointStyle: true,
        padding: 15,
        font: {
          family: "'Inter', sans-serif",
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(42, 42, 50, 0.95)',
      titleFont: { family: "'Inter', sans-serif", size: 13, weight: '600' },
      bodyFont: { family: "'Inter', sans-serif", size: 12 },
      padding: 12,
      cornerRadius: 8,
      callbacks: {
        label: function(context) {
          let value = context.parsed.y;
          if (typeof value === 'number') {
            return `${context.dataset.label}: ${formatChartCurrency(value)}`;
          }
          return `${context.dataset.label}: ${value}`;
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        font: {
          family: "'Inter', sans-serif",
          size: 11
        }
      }
    },
    y: {
      beginAtZero: false,
      grid: {
        color: 'rgba(116, 69, 173, 0.1)'
      },
      ticks: {
        font: {
          family: "'Inter', sans-serif",
          size: 11
        },
        callback: function(value) {
          return formatChartCurrency(value);
        }
      }
    }
  }
};

// Format currency for charts
function formatChartCurrency(value) {
  if (value >= 1000000) {
    return '€' + (value / 1000000).toFixed(2) + 'M';
  } else if (value >= 1000) {
    return '€' + (value / 1000).toFixed(1) + 'K';
  }
  return '€' + value.toFixed(0);
}

// Store chart instances to destroy before recreating
let chartInstances = {};

// ============================================
// PORTFOLIO TREND CHART
// Shows net worth over recent months
// ============================================
function renderPortfolioTrendChart() {
  const canvas = document.getElementById('portfolio-trend-chart');
  if (!canvas) return;
  
  // Destroy existing chart
  if (chartInstances.portfolioTrend) {
    chartInstances.portfolioTrend.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  
  // Use portfolio snapshots data (reversed for chronological order)
  const snapshots = [...PORTFOLIO_SNAPSHOTS_DATA].reverse();
  const labels = snapshots.map(s => {
    const date = new Date(s.date);
    return date.toLocaleDateString('es-ES', { month: 'short', year: '2-digit' });
  });
  
  chartInstances.portfolioTrend = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Net Worth',
          data: snapshots.map(s => s.net_worth),
          borderColor: CHART_COLORS.primary,
          backgroundColor: CHART_COLORS.primaryLight,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: CHART_COLORS.primary
        },
        {
          label: 'Assets',
          data: snapshots.map(s => s.total_assets),
          borderColor: CHART_COLORS.success,
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 5,
          pointBackgroundColor: CHART_COLORS.success
        }
      ]
    },
    options: {
      ...commonOptions,
      plugins: {
        ...commonOptions.plugins,
        title: {
          display: false
        }
      }
    }
  });
}

// ============================================
// HOLDINGS BAR CHART
// Shows value breakdown by holding
// ============================================
function renderHoldingsTrendChart() {
  const canvas = document.getElementById('holdings-trend-chart');
  if (!canvas) return;
  
  // Destroy existing chart
  if (chartInstances.holdingsTrend) {
    chartInstances.holdingsTrend.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  
  // Get holdings with significant value
  const holdingsWithValues = HOLDINGS_DATA
    .filter(h => h.level === 'investment')
    .map(h => ({
      ...h,
      currentValue: getHoldingValue(h.holding_id)
    }))
    .filter(h => h.currentValue > 1000)
    .sort((a, b) => b.currentValue - a.currentValue)
    .slice(0, 8);  // Top 8 holdings
  
  const labels = holdingsWithValues.map(h => {
    // Truncate long names
    const name = h.name.length > 15 ? h.name.substring(0, 15) + '...' : h.name;
    return name;
  });
  
  const values = holdingsWithValues.map(h => h.currentValue);
  
  // Generate colors based on holding type
  const colors = holdingsWithValues.map((h, i) => {
    if (h.class === 'crypto') return CHART_COLORS.warning;
    if (h.class === 'realEstate') return CHART_COLORS.info;
    if (h.class === 'retirementPlans') return CHART_COLORS.success;
    return POSITION_COLORS[i % POSITION_COLORS.length].border;
  });
  
  chartInstances.holdingsTrend = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Current Value (EUR)',
        data: values,
        backgroundColor: colors.map(c => c.replace(')', ', 0.7)').replace('rgb', 'rgba').replace('#', 'rgba(').replace(/([A-Fa-f0-9]{2})([A-Fa-f0-9]{2})([A-Fa-f0-9]{2})/, (_, r, g, b) => 
          `${parseInt(r, 16)}, ${parseInt(g, 16)}, ${parseInt(b, 16)}, 0.7)`)),
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      ...commonOptions,
      indexAxis: 'y',  // Horizontal bar chart
      plugins: {
        ...commonOptions.plugins,
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: {
            color: 'rgba(116, 69, 173, 0.1)'
          },
          ticks: {
            font: {
              family: "'Inter', sans-serif",
              size: 11
            },
            callback: function(value) {
              return formatChartCurrency(value);
            }
          }
        },
        y: {
          grid: {
            display: false
          },
          ticks: {
            font: {
              family: "'Inter', sans-serif",
              size: 11
            }
          }
        }
      }
    }
  });
}

// ============================================
// POSITION PERFORMANCE CHART
// Shows P&L for each position (uses Valuations data)
// ============================================
function renderPositionPerformanceChart() {
  const canvas = document.getElementById('position-performance-chart');
  if (!canvas) return;
  
  // Destroy existing chart
  if (chartInstances.positionPerformance) {
    chartInstances.positionPerformance.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  
  // Get positions with P&L data from Valuations
  const positionsWithPnL = POSITIONS_DATA
    .map(pos => {
      const valuation = getLatestValuation(pos.position_id);
      if (!valuation || valuation.value === 0) return null;
      return {
        ...pos,
        value: valuation.value,
        unrealized_pnl: valuation.unrealized_pnl || 0,
        pnl_pct: valuation.unrealized_pnl_pct || 0
      };
    })
    .filter(p => p !== null && Math.abs(p.value) > 100)
    .sort((a, b) => b.unrealized_pnl - a.unrealized_pnl)
    .slice(0, 10);
  
  const labels = positionsWithPnL.map(p => p.ticker);
  const pnlValues = positionsWithPnL.map(p => p.unrealized_pnl);
  
  // Color based on positive/negative
  const colors = pnlValues.map(v => v >= 0 ? CHART_COLORS.success : CHART_COLORS.danger);
  const bgColors = pnlValues.map(v => v >= 0 ? CHART_COLORS.successLight : CHART_COLORS.dangerLight);
  
  chartInstances.positionPerformance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Unrealized P&L',
        data: pnlValues,
        backgroundColor: bgColors,
        borderColor: colors,
        borderWidth: 2,
        borderRadius: 6
      }]
    },
    options: {
      ...commonOptions,
      plugins: {
        ...commonOptions.plugins,
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          grid: {
            color: 'rgba(116, 69, 173, 0.1)'
          },
          ticks: {
            font: {
              family: "'Inter', sans-serif",
              size: 11
            },
            callback: function(value) {
              return formatChartCurrency(value);
            }
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });
}

// ============================================
// ALLOCATION PIE CHART
// Shows asset allocation by category
// ============================================
function renderAllocationPieChart() {
  const canvas = document.getElementById('allocation-pie-chart');
  if (!canvas) return;
  
  // Destroy existing chart
  if (chartInstances.allocationPie) {
    chartInstances.allocationPie.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  
  // Calculate allocation by class
  const allocation = {};
  HOLDINGS_DATA.forEach(h => {
    if (h.level !== 'investment') return;
    const value = getHoldingValue(h.holding_id);
    const className = getTypeLabel(h.class);
    allocation[className] = (allocation[className] || 0) + value;
  });
  
  const sortedAllocation = Object.entries(allocation)
    .sort((a, b) => b[1] - a[1]);
  
  const labels = sortedAllocation.map(([name]) => name);
  const values = sortedAllocation.map(([, value]) => value);
  
  chartInstances.allocationPie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: [
          CHART_COLORS.primary,
          CHART_COLORS.success,
          CHART_COLORS.warning,
          CHART_COLORS.info,
          CHART_COLORS.purple,
          CHART_COLORS.danger
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            usePointStyle: true,
            padding: 15,
            font: {
              family: "'Inter', sans-serif",
              size: 11
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(42, 42, 50, 0.95)',
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.raw / total) * 100).toFixed(1);
              return `${context.label}: ${formatChartCurrency(context.raw)} (${percentage}%)`;
            }
          }
        }
      }
    }
  });
}

// ============================================
// INITIALIZE ALL CHARTS
// ============================================
function initializeCharts() {
  renderPortfolioTrendChart();
  renderHoldingsTrendChart();
}

// Make functions available globally
window.initializeCharts = initializeCharts;
window.renderPortfolioTrendChart = renderPortfolioTrendChart;
window.renderHoldingsTrendChart = renderHoldingsTrendChart;
window.renderPositionPerformanceChart = renderPositionPerformanceChart;
window.renderAllocationPieChart = renderAllocationPieChart;
