/**
 * EHS Audit Management System
 * Charts and Data Visualization
 * NinjaTech AI - 2025
 */

// Initialize charts when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Check if Chart.js is loaded
  if (typeof Chart !== 'undefined') {
    initializeCharts();
  } else {
    console.warn('Chart.js is not loaded. Charts will not be rendered.');
  }
});

/**
 * Initialize all charts in the application
 */
function initializeCharts() {
  // Dashboard charts
  initAuditStatusChart();
  initFindingsByCategoryChart();
  initAuditScoreTrendChart();
  initComplianceRateChart();
  initRiskHeatmapChart();
  initFindingsSeverityChart();
  
  // Audit detail charts
  if (document.getElementById('auditScoreChart')) {
    initAuditScoreChart();
  }
  
  // CAPA charts
  if (document.getElementById('capaStatusChart')) {
    initCapaStatusChart();
  }
  
  // Performance charts
  if (document.getElementById('performanceTrendChart')) {
    initPerformanceTrendChart();
  }
}

/**
 * Initialize Audit Status Chart
 */
function initAuditStatusChart() {
  const chartElement = document.getElementById('auditStatusChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Completed', 'In Progress', 'Scheduled', 'Overdue', 'Pending'],
    datasets: [{
      data: [25, 18, 12, 8, 5],
      backgroundColor: [
        'rgba(40, 167, 69, 0.8)',  // Completed - success
        'rgba(255, 193, 7, 0.8)',  // In Progress - warning
        'rgba(23, 162, 184, 0.8)', // Scheduled - info
        'rgba(220, 53, 69, 0.8)',  // Overdue - danger
        'rgba(108, 117, 125, 0.8)' // Pending - secondary
      ],
      borderColor: [
        'rgba(40, 167, 69, 1)',
        'rgba(255, 193, 7, 1)',
        'rgba(23, 162, 184, 1)',
        'rgba(220, 53, 69, 1)',
        'rgba(108, 117, 125, 1)'
      ],
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    legend: {
      position: 'bottom',
      labels: {
        padding: 20,
        boxWidth: 12
      }
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          const dataset = data.datasets[tooltipItem.datasetIndex];
          const total = dataset.data.reduce((previousValue, currentValue) => previousValue + currentValue);
          const currentValue = dataset.data[tooltipItem.index];
          const percentage = Math.round((currentValue / total) * 100);
          return `${data.labels[tooltipItem.index]}: ${currentValue} (${percentage}%)`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'doughnut',
    data: data,
    options: options
  });
}

/**
 * Initialize Findings By Category Chart
 */
function initFindingsByCategoryChart() {
  const chartElement = document.getElementById('findingsByCategoryChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Safety Procedures', 'Equipment Maintenance', 'Training Compliance', 'Documentation', 'Environmental Controls', 'Emergency Preparedness'],
    datasets: [{
      label: 'Number of Findings',
      data: [42, 28, 21, 15, 12, 8],
      backgroundColor: 'rgba(0, 86, 179, 0.7)',
      borderColor: 'rgba(0, 86, 179, 1)',
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        gridLines: {
          display: false
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45
        }
      }],
      yAxes: [{
        gridLines: {
          drawBorder: false
        },
        ticks: {
          beginAtZero: true
        }
      }]
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          return `${data.datasets[tooltipItem.datasetIndex].label}: ${tooltipItem.yLabel}`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'bar',
    data: data,
    options: options
  });
}

/**
 * Initialize Audit Score Trend Chart
 */
function initAuditScoreTrendChart() {
  const chartElement = document.getElementById('auditScoreTrendChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Average Audit Score',
      data: [72, 75, 78, 76, 80, 82, 85, 87, 86, 88, 90, 92],
      backgroundColor: 'rgba(0, 86, 179, 0.1)',
      borderColor: 'rgba(0, 86, 179, 1)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(0, 86, 179, 1)',
      pointRadius: 4,
      pointHoverRadius: 6,
      fill: true
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        gridLines: {
          drawOnChartArea: false
        }
      }],
      yAxes: [{
        gridLines: {
          drawBorder: false
        },
        ticks: {
          beginAtZero: false,
          min: 50,
          max: 100,
          callback: function(value) {
            return value + '%';
          }
        }
      }]
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          return `${data.datasets[tooltipItem.datasetIndex].label}: ${tooltipItem.yLabel}%`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'line',
    data: data,
    options: options
  });
}

/**
 * Initialize Compliance Rate Chart
 */
function initComplianceRateChart() {
  const chartElement = document.getElementById('complianceRateChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Safety', 'Environmental', 'Health', 'Quality', 'Security'],
    datasets: [{
      label: 'Compliance Rate',
      data: [92, 87, 85, 90, 82],
      backgroundColor: [
        'rgba(40, 167, 69, 0.7)',
        'rgba(23, 162, 184, 0.7)',
        'rgba(255, 193, 7, 0.7)',
        'rgba(0, 86, 179, 0.7)',
        'rgba(108, 117, 125, 0.7)'
      ],
      borderColor: [
        'rgba(40, 167, 69, 1)',
        'rgba(23, 162, 184, 1)',
        'rgba(255, 193, 7, 1)',
        'rgba(0, 86, 179, 1)',
        'rgba(108, 117, 125, 1)'
      ],
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        gridLines: {
          display: false
        }
      }],
      yAxes: [{
        gridLines: {
          drawBorder: false
        },
        ticks: {
          beginAtZero: true,
          max: 100,
          callback: function(value) {
            return value + '%';
          }
        }
      }]
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          return `${data.labels[tooltipItem.index]}: ${tooltipItem.yLabel}%`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'bar',
    data: data,
    options: options
  });
}

/**
 * Initialize Risk Heatmap Chart
 * Note: This is a placeholder. In a real implementation, you might use a specialized library for heatmaps
 */
function initRiskHeatmapChart() {
  const chartElement = document.getElementById('riskHeatmapChart');
  if (!chartElement) return;
  
  // For a real heatmap, you would use a specialized library or custom implementation
  console.log('Risk Heatmap Chart would be initialized here');
}

/**
 * Initialize Findings Severity Chart
 */
function initFindingsSeverityChart() {
  const chartElement = document.getElementById('findingsSeverityChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [{
      data: [15, 35, 50],
      backgroundColor: [
        'rgba(220, 53, 69, 0.8)',  // High - danger
        'rgba(255, 193, 7, 0.8)',  // Medium - warning
        'rgba(23, 162, 184, 0.8)'  // Low - info
      ],
      borderColor: [
        'rgba(220, 53, 69, 1)',
        'rgba(255, 193, 7, 1)',
        'rgba(23, 162, 184, 1)'
      ],
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    legend: {
      position: 'bottom',
      labels: {
        padding: 20,
        boxWidth: 12
      }
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          const dataset = data.datasets[tooltipItem.datasetIndex];
          const total = dataset.data.reduce((previousValue, currentValue) => previousValue + currentValue);
          const currentValue = dataset.data[tooltipItem.index];
          const percentage = Math.round((currentValue / total) * 100);
          return `${data.labels[tooltipItem.index]} Severity: ${currentValue} (${percentage}%)`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'pie',
    data: data,
    options: options
  });
}

/**
 * Initialize Audit Score Chart for a specific audit
 */
function initAuditScoreChart() {
  const chartElement = document.getElementById('auditScoreChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Safety Procedures', 'Equipment Maintenance', 'Training Compliance', 'Documentation', 'Environmental Controls'],
    datasets: [{
      label: 'Score',
      data: [85, 92, 78, 88, 95],
      backgroundColor: 'rgba(0, 86, 179, 0.7)',
      borderColor: 'rgba(0, 86, 179, 1)',
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        gridLines: {
          display: false
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45
        }
      }],
      yAxes: [{
        gridLines: {
          drawBorder: false
        },
        ticks: {
          beginAtZero: true,
          max: 100,
          callback: function(value) {
            return value + '%';
          }
        }
      }]
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          return `Score: ${tooltipItem.yLabel}%`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'bar',
    data: data,
    options: options
  });
}

/**
 * Initialize CAPA Status Chart
 */
function initCapaStatusChart() {
  const chartElement = document.getElementById('capaStatusChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Open', 'In Progress', 'Completed', 'Overdue'],
    datasets: [{
      data: [12, 25, 45, 8],
      backgroundColor: [
        'rgba(23, 162, 184, 0.8)', // Open - info
        'rgba(255, 193, 7, 0.8)',  // In Progress - warning
        'rgba(40, 167, 69, 0.8)',  // Completed - success
        'rgba(220, 53, 69, 0.8)'   // Overdue - danger
      ],
      borderColor: [
        'rgba(23, 162, 184, 1)',
        'rgba(255, 193, 7, 1)',
        'rgba(40, 167, 69, 1)',
        'rgba(220, 53, 69, 1)'
      ],
      borderWidth: 1
    }]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    legend: {
      position: 'bottom',
      labels: {
        padding: 20,
        boxWidth: 12
      }
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          const dataset = data.datasets[tooltipItem.datasetIndex];
          const total = dataset.data.reduce((previousValue, currentValue) => previousValue + currentValue);
          const currentValue = dataset.data[tooltipItem.index];
          const percentage = Math.round((currentValue / total) * 100);
          return `${data.labels[tooltipItem.index]}: ${currentValue} (${percentage}%)`;
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'doughnut',
    data: data,
    options: options
  });
}

/**
 * Initialize Performance Trend Chart
 */
function initPerformanceTrendChart() {
  const chartElement = document.getElementById('performanceTrendChart');
  if (!chartElement) return;
  
  // Sample data - in a real application, this would come from an API
  const data = {
    labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025'],
    datasets: [
      {
        label: 'Audit Score',
        data: [75, 78, 82, 85, 88, 92],
        backgroundColor: 'rgba(0, 86, 179, 0.1)',
        borderColor: 'rgba(0, 86, 179, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(0, 86, 179, 1)',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        yAxisID: 'y-axis-1'
      },
      {
        label: 'Findings',
        data: [42, 38, 32, 28, 22, 18],
        backgroundColor: 'rgba(220, 53, 69, 0.1)',
        borderColor: 'rgba(220, 53, 69, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(220, 53, 69, 1)',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        yAxisID: 'y-axis-2'
      }
    ]
  };
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        gridLines: {
          drawOnChartArea: false
        }
      }],
      yAxes: [
        {
          id: 'y-axis-1',
          position: 'left',
          gridLines: {
            drawBorder: false
          },
          ticks: {
            beginAtZero: false,
            min: 50,
            max: 100,
            callback: function(value) {
              return value + '%';
            }
          }
        },
        {
          id: 'y-axis-2',
          position: 'right',
          gridLines: {
            drawBorder: false,
            display: false
          },
          ticks: {
            beginAtZero: true
          }
        }
      ]
    },
    legend: {
      display: true,
      position: 'bottom'
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          const dataset = data.datasets[tooltipItem.datasetIndex];
          if (dataset.yAxisID === 'y-axis-1') {
            return `${dataset.label}: ${tooltipItem.yLabel}%`;
          } else {
            return `${dataset.label}: ${tooltipItem.yLabel}`;
          }
        }
      }
    }
  };
  
  new Chart(chartElement, {
    type: 'line',
    data: data,
    options: options
  });
}

/**
 * Create a gauge chart
 * @param {string} elementId - The ID of the canvas element
 * @param {number} value - The gauge value (0-100)
 * @param {string} label - The gauge label
 * @param {Object} options - Additional options
 */
function createGaugeChart(elementId, value, label, options = {}) {
  const chartElement = document.getElementById(elementId);
  if (!chartElement) return;
  
  // Default options
  const defaultOptions = {
    minValue: 0,
    maxValue: 100,
    thresholds: [33, 66],
    colors: ['#dc3545', '#ffc107', '#28a745']
  };
  
  // Merge options
  const chartOptions = { ...defaultOptions, ...options };
  
  // Determine color based on thresholds
  let color = chartOptions.colors[0];
  if (value >= chartOptions.thresholds[1]) {
    color = chartOptions.colors[2];
  } else if (value >= chartOptions.thresholds[0]) {
    color = chartOptions.colors[1];
  }
  
  // Calculate angle for gauge needle
  const angle = (value / chartOptions.maxValue) * 180;
  
  // Create gauge data
  const data = {
    datasets: [{
      data: [value, chartOptions.maxValue - value],
      backgroundColor: [color, '#e9ecef'],
      borderWidth: 0
    }]
  };
  
  // Gauge chart options
  const gaugeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    circumference: Math.PI,
    rotation: Math.PI,
    cutoutPercentage: 70,
    legend: {
      display: false
    },
    tooltips: {
      enabled: false
    },
    title: {
      display: true,
      text: label,
      position: 'bottom',
      fontSize: 16,
      fontColor: '#495057'
    },
    animation: {
      animateRotate: true,
      animateScale: false
    }
  };
  
  // Create chart
  const chart = new Chart(chartElement, {
    type: 'doughnut',
    data: data,
    options: gaugeOptions
  });
  
  // Add value text in center
  Chart.pluginService.register({
    afterDraw: function(chart) {
      if (chart.canvas.id === elementId) {
        const width = chart.chart.width;
        const height = chart.chart.height;
        const ctx = chart.chart.ctx;
        
        ctx.restore();
        ctx.font = '30px Arial';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        ctx.fillStyle = color;
        ctx.fillText(`${value}%`, width / 2, height / 2 - 15);
        
        ctx.font = '14px Arial';
        ctx.fillStyle = '#6c757d';
        ctx.fillText('Score', width / 2, height / 2 + 15);
        ctx.save();
      }
    }
  });
  
  return chart;
}

/**
 * Create a progress bar chart
 * @param {string} elementId - The ID of the canvas element
 * @param {number} value - The progress value (0-100)
 * @param {string} label - The progress label
 * @param {Object} options - Additional options
 */
function createProgressChart(elementId, value, label, options = {}) {
  const chartElement = document.getElementById(elementId);
  if (!chartElement) return;
  
  // Default options
  const defaultOptions = {
    minValue: 0,
    maxValue: 100,
    thresholds: [33, 66],
    colors: ['#dc3545', '#ffc107', '#28a745']
  };
  
  // Merge options
  const chartOptions = { ...defaultOptions, ...options };
  
  // Determine color based on thresholds
  let color = chartOptions.colors[0];
  if (value >= chartOptions.thresholds[1]) {
    color = chartOptions.colors[2];
  } else if (value >= chartOptions.thresholds[0]) {
    color = chartOptions.colors[1];
  }
  
  // Create progress data
  const data = {
    labels: [label],
    datasets: [{
      data: [value],
      backgroundColor: color,
      borderColor: color,
      borderWidth: 1
    }]
  };
  
  // Progress chart options
  const progressOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      xAxes: [{
        ticks: {
          beginAtZero: true,
          max: chartOptions.maxValue,
          callback: function(value) {
            return value + '%';
          }
        },
        gridLines: {
          display: false
        }
      }],
      yAxes: [{
        gridLines: {
          display: false
        }
      }]
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem) {
          return `${tooltipItem.xLabel}%`;
        }
      }
    }
  };
  
  // Create chart
  const chart = new Chart(chartElement, {
    type: 'horizontalBar',
    data: data,
    options: progressOptions
  });
  
  return chart;
}

/**
 * Create a radar chart for audit categories
 * @param {string} elementId - The ID of the canvas element
 * @param {Array} categories - The category labels
 * @param {Array} values - The category values
 * @param {Object} options - Additional options
 */
function createAuditRadarChart(elementId, categories, values, options = {}) {
  const chartElement = document.getElementById(elementId);
  if (!chartElement) return;
  
  // Default options
  const defaultOptions = {
    maxValue: 100,
    color: 'rgba(0, 86, 179, 0.7)',
    borderColor: 'rgba(0, 86, 179, 1)'
  };
  
  // Merge options
  const chartOptions = { ...defaultOptions, ...options };
  
  // Create radar data
  const data = {
    labels: categories,
    datasets: [{
      label: 'Audit Score',
      data: values,
      backgroundColor: chartOptions.color,
      borderColor: chartOptions.borderColor,
      borderWidth: 2,
      pointBackgroundColor: chartOptions.borderColor,
      pointRadius: 4,
      pointHoverRadius: 6
    }]
  };
  
  // Radar chart options
  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scale: {
      ticks: {
        beginAtZero: true,
        max: chartOptions.maxValue,
        stepSize: 20
      },
      pointLabels: {
        fontSize: 12
      }
    },
    legend: {
      display: false
    },
    tooltips: {
      callbacks: {
        label: function(tooltipItem, data) {
          return `${data.labels[tooltipItem.index]}: ${tooltipItem.yLabel}%`;
        }
      }
    }
  };
  
  // Create chart
  const chart = new Chart(chartElement, {
    type: 'radar',
    data: data,
    options: radarOptions
  });
  
  return chart;
}

/**
 * Update chart data
 * @param {Chart} chart - The Chart.js instance
 * @param {Array} data - The new data array
 * @param {number} datasetIndex - The dataset index to update (default: 0)
 */
function updateChartData(chart, data, datasetIndex = 0) {
  if (!chart) return;
  
  chart.data.datasets[datasetIndex].data = data;
  chart.update();
}

/**
 * Update chart labels
 * @param {Chart} chart - The Chart.js instance
 * @param {Array} labels - The new labels array
 */
function updateChartLabels(chart, labels) {
  if (!chart) return;
  
  chart.data.labels = labels;
  chart.update();
}

/**
 * Destroy a chart instance
 * @param {Chart} chart - The Chart.js instance
 */
function destroyChart(chart) {
  if (chart) {
    chart.destroy();
  }
}

/**
 * Export chart as image
 * @param {string} chartId - The ID of the chart canvas
 * @param {string} fileName - The file name for the downloaded image
 */
function exportChartAsImage(chartId, fileName = 'chart') {
  const canvas = document.getElementById(chartId);
  if (!canvas) return;
  
  // Create a temporary link element
  const link = document.createElement('a');
  link.download = `${fileName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/**
 * Format number with commas
 * @param {number} number - The number to format
 * @returns {string} Formatted number
 */
function formatNumber(number) {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Calculate percentage
 * @param {number} value - The value
 * @param {number} total - The total
 * @returns {number} Percentage
 */
function calculatePercentage(value, total) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Get color based on value and thresholds
 * @param {number} value - The value
 * @param {Array} thresholds - The threshold values [low, medium]
 * @param {Array} colors - The colors [low, medium, high]
 * @returns {string} Color
 */
function getColorByThreshold(value, thresholds = [33, 66], colors = ['#dc3545', '#ffc107', '#28a745']) {
  if (value >= thresholds[1]) {
    return colors[2]; // high
  } else if (value >= thresholds[0]) {
    return colors[1]; // medium
  } else {
    return colors[0]; // low
  }
}