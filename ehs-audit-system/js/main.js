/**
 * EHS Audit Management System
 * Main JavaScript File
 * NinjaTech AI - 2025
 */

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initSidebar();
  initNavigation();
  initModals();
  initDropdowns();
  initTabs();
  initTooltips();
  initFormValidation();
  initDatepickers();
  initCharts();
  initDataTables();
  initQuestionnaireBuilder();
  initFileUpload();
  initNotifications();
  
  // Check if dashboard exists and initialize dashboard-specific components
  if (document.querySelector('.dashboard-container')) {
    initDashboard();
  }
  
  // Check if audit listing exists and initialize audit-specific components
  if (document.querySelector('.audit-listing')) {
    initAuditListing();
  }
  
  // Check if checklist builder exists and initialize checklist-specific components
  if (document.querySelector('.checklist-builder')) {
    initChecklistBuilder();
  }
  
  // Check if audit execution exists and initialize audit execution-specific components
  if (document.querySelector('.audit-execution')) {
    initAuditExecution();
  }
  
  // Check if findings management exists and initialize findings-specific components
  if (document.querySelector('.findings-management')) {
    initFindingsManagement();
  }
  
  // Check if CAPA management exists and initialize CAPA-specific components
  if (document.querySelector('.capa-management')) {
    initCapaManagement();
  }
});

/**
 * Initialize sidebar functionality
 */
function initSidebar() {
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  const mainContent = document.querySelector('.main-content');
  
  if (sidebarToggle && sidebar && mainContent) {
    // Check if sidebar state is stored in localStorage
    const sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    
    // Set initial state based on localStorage or default to expanded
    if (sidebarCollapsed) {
      sidebar.classList.add('sidebar-collapsed');
      mainContent.classList.add('main-content-expanded');
    }
    
    // Toggle sidebar on click
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('sidebar-collapsed');
      mainContent.classList.toggle('main-content-expanded');
      
      // Store state in localStorage
      localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('sidebar-collapsed'));
    });
  }
}

/**
 * Initialize navigation functionality
 */
function initNavigation() {
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (navbarToggle && navbarCollapse) {
    // Toggle mobile navigation
    navbarToggle.addEventListener('click', function() {
      navbarCollapse.classList.toggle('show');
    });
    
    // Close mobile navigation when clicking outside
    document.addEventListener('click', function(event) {
      if (!navbarToggle.contains(event.target) && !navbarCollapse.contains(event.target)) {
        navbarCollapse.classList.remove('show');
      }
    });
  }
  
  // Set active navigation item based on current page
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link, .sidebar-nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href) && href !== '/') {
      link.classList.add('active');
    } else if (href === '/' && currentPath === '/') {
      link.classList.add('active');
    }
  });
}

/**
 * Initialize modal functionality
 */
function initModals() {
  // Modal triggers
  const modalTriggers = document.querySelectorAll('[data-toggle="modal"]');
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('data-target');
      const modal = document.querySelector(targetId);
      
      if (modal) {
        openModal(modal);
      }
    });
  });
  
  // Modal close buttons
  const closeButtons = document.querySelectorAll('[data-dismiss="modal"]');
  
  closeButtons.forEach(button => {
    button.addEventListener('click', function() {
      const modal = this.closest('.modal');
      if (modal) {
        closeModal(modal);
      }
    });
  });
  
  // Close modal when clicking on backdrop
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
      closeModal(e.target);
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const openModal = document.querySelector('.modal.show');
      if (openModal) {
        closeModal(openModal);
      }
    }
  });
}

/**
 * Open a modal
 * @param {HTMLElement} modal - The modal element to open
 */
function openModal(modal) {
  // Create backdrop if it doesn't exist
  let backdrop = document.querySelector('.modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    document.body.appendChild(backdrop);
  }
  
  // Show modal
  modal.style.display = 'block';
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
  
  // Prevent body scrolling
  document.body.style.overflow = 'hidden';
}

/**
 * Close a modal
 * @param {HTMLElement} modal - The modal element to close
 */
function closeModal(modal) {
  modal.classList.remove('show');
  
  // Remove modal after animation
  setTimeout(() => {
    modal.style.display = 'none';
    
    // Check if there are other open modals
    const openModals = document.querySelectorAll('.modal.show');
    if (openModals.length === 0) {
      // Remove backdrop if no open modals
      const backdrop = document.querySelector('.modal-backdrop');
      if (backdrop) {
        document.body.removeChild(backdrop);
      }
      
      // Restore body scrolling
      document.body.style.overflow = '';
    }
  }, 300);
}

/**
 * Initialize dropdown functionality
 */
function initDropdowns() {
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const dropdown = this.parentElement;
      const menu = dropdown.querySelector('.dropdown-menu');
      
      // Close all other dropdowns
      document.querySelectorAll('.dropdown.show').forEach(openDropdown => {
        if (openDropdown !== dropdown) {
          openDropdown.classList.remove('show');
          openDropdown.querySelector('.dropdown-menu').style.display = 'none';
        }
      });
      
      // Toggle current dropdown
      dropdown.classList.toggle('show');
      menu.style.display = dropdown.classList.contains('show') ? 'block' : 'none';
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown.show').forEach(dropdown => {
        dropdown.classList.remove('show');
        dropdown.querySelector('.dropdown-menu').style.display = 'none';
      });
    }
  });
}

/**
 * Initialize tab functionality
 */
function initTabs() {
  const tabLinks = document.querySelectorAll('.nav-tabs .nav-link');
  
  tabLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Get the target tab content
      const targetId = this.getAttribute('href');
      const targetTab = document.querySelector(targetId);
      
      if (!targetTab) return;
      
      // Get the parent tab container
      const tabContainer = this.closest('.nav-tabs');
      const tabContentContainer = document.querySelector(tabContainer.getAttribute('data-tab-content'));
      
      if (!tabContentContainer) return;
      
      // Deactivate all tabs
      tabContainer.querySelectorAll('.nav-link').forEach(tab => {
        tab.classList.remove('active');
      });
      
      // Hide all tab content
      tabContentContainer.querySelectorAll('.tab-pane').forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none';
      });
      
      // Activate current tab and show content
      this.classList.add('active');
      targetTab.classList.add('active');
      targetTab.style.display = 'block';
    });
  });
  
  // Activate default tabs
  document.querySelectorAll('.nav-tabs').forEach(tabContainer => {
    const defaultTab = tabContainer.querySelector('.nav-link.active') || tabContainer.querySelector('.nav-link');
    if (defaultTab) {
      defaultTab.click();
    }
  });
}

/**
 * Initialize tooltip functionality
 */
function initTooltips() {
  const tooltipTriggers = document.querySelectorAll('[data-toggle="tooltip"]');
  
  tooltipTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', function() {
      const title = this.getAttribute('title') || this.getAttribute('data-title');
      if (!title) return;
      
      // Create tooltip element
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      
      const tooltipInner = document.createElement('div');
      tooltipInner.className = 'tooltip-inner';
      tooltipInner.textContent = title;
      
      tooltip.appendChild(tooltipInner);
      document.body.appendChild(tooltip);
      
      // Position tooltip
      const triggerRect = this.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      
      const top = triggerRect.top - tooltipRect.height - 10;
      const left = triggerRect.left + (triggerRect.width / 2) - (tooltipRect.width / 2);
      
      tooltip.style.top = `${top + window.scrollY}px`;
      tooltip.style.left = `${left}px`;
      
      // Show tooltip
      setTimeout(() => {
        tooltip.style.opacity = '1';
      }, 10);
      
      // Store tooltip reference
      this._tooltip = tooltip;
      
      // Remove title to prevent default browser tooltip
      this.setAttribute('data-title', title);
      this.removeAttribute('title');
    });
    
    trigger.addEventListener('mouseleave', function() {
      if (this._tooltip) {
        this._tooltip.style.opacity = '0';
        
        // Remove tooltip after animation
        setTimeout(() => {
          if (this._tooltip && this._tooltip.parentNode) {
            document.body.removeChild(this._tooltip);
            this._tooltip = null;
          }
        }, 300);
        
        // Restore title attribute
        const dataTitle = this.getAttribute('data-title');
        if (dataTitle) {
          this.setAttribute('title', dataTitle);
        }
      }
    });
  });
}

/**
 * Initialize form validation
 */
function initFormValidation() {
  const forms = document.querySelectorAll('.needs-validation');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(event) {
      if (!this.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      
      this.classList.add('was-validated');
    }, false);
  });
}

/**
 * Initialize datepicker functionality
 * Note: This is a placeholder. In a real implementation, you would use a library like Flatpickr or DateRangePicker
 */
function initDatepickers() {
  // Placeholder for datepicker initialization
  console.log('Datepickers initialized');
}

/**
 * Initialize chart functionality
 * Note: This is a placeholder. In a real implementation, you would use a library like Chart.js or ApexCharts
 */
function initCharts() {
  // Placeholder for chart initialization
  console.log('Charts initialized');
}

/**
 * Initialize DataTables functionality
 * Note: This is a placeholder. In a real implementation, you would use a library like DataTables
 */
function initDataTables() {
  // Placeholder for DataTables initialization
  console.log('DataTables initialized');
}

/**
 * Initialize questionnaire builder functionality
 */
function initQuestionnaireBuilder() {
  // Add question group
  const addGroupButtons = document.querySelectorAll('.add-question-group');
  
  addGroupButtons.forEach(button => {
    button.addEventListener('click', function() {
      const container = this.closest('.questionnaire-builder').querySelector('.question-groups-container');
      const groupIndex = container.querySelectorAll('.question-group').length;
      
      const groupTemplate = `
        <div class="question-group" data-group-index="${groupIndex}">
          <div class="question-group-header">
            <input type="text" class="form-control" placeholder="Question Group Name" name="groups[${groupIndex}][name]" required>
            <div class="question-group-actions">
              <button type="button" class="btn btn-sm btn-outline-primary add-question" data-group-index="${groupIndex}">
                <i class="fas fa-plus"></i> Add Question
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger remove-group">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div class="question-group-body">
            <div class="questions-container"></div>
          </div>
        </div>
      `;
      
      container.insertAdjacentHTML('beforeend', groupTemplate);
      
      // Initialize the new group's buttons
      initQuestionGroupButtons(container.querySelector(`.question-group[data-group-index="${groupIndex}"]`));
    });
  });
  
  // Initialize existing question groups
  document.querySelectorAll('.question-group').forEach(group => {
    initQuestionGroupButtons(group);
  });
}

/**
 * Initialize buttons for a question group
 * @param {HTMLElement} group - The question group element
 */
function initQuestionGroupButtons(group) {
  // Add question button
  const addQuestionBtn = group.querySelector('.add-question');
  if (addQuestionBtn) {
    addQuestionBtn.addEventListener('click', function() {
      const groupIndex = this.getAttribute('data-group-index');
      const questionsContainer = group.querySelector('.questions-container');
      const questionIndex = questionsContainer.querySelectorAll('.question-item').length;
      
      const questionTemplate = `
        <div class="question-item" data-question-index="${questionIndex}">
          <div class="question-header">
            <div class="form-row">
              <div class="col-md-8">
                <input type="text" class="form-control" placeholder="Question Text" name="groups[${groupIndex}][questions][${questionIndex}][text]" required>
              </div>
              <div class="col-md-4">
                <select class="form-control" name="groups[${groupIndex}][questions][${questionIndex}][type]">
                  <option value="single">Single Select</option>
                  <option value="multi">Multi Select</option>
                  <option value="text">Text Input</option>
                </select>
              </div>
            </div>
          </div>
          <div class="question-body">
            <div class="options-container"></div>
            <div class="question-actions mt-2">
              <button type="button" class="btn btn-sm btn-outline-primary add-option" data-group-index="${groupIndex}" data-question-index="${questionIndex}">
                <i class="fas fa-plus"></i> Add Option
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger remove-question">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      
      questionsContainer.insertAdjacentHTML('beforeend', questionTemplate);
      
      // Initialize the new question's buttons
      initQuestionButtons(questionsContainer.querySelector(`.question-item[data-question-index="${questionIndex}"]`));
    });
  }
  
  // Remove group button
  const removeGroupBtn = group.querySelector('.remove-group');
  if (removeGroupBtn) {
    removeGroupBtn.addEventListener('click', function() {
      if (confirm('Are you sure you want to remove this question group?')) {
        group.remove();
      }
    });
  }
  
  // Initialize existing questions
  group.querySelectorAll('.question-item').forEach(question => {
    initQuestionButtons(question);
  });
}

/**
 * Initialize buttons for a question
 * @param {HTMLElement} question - The question element
 */
function initQuestionButtons(question) {
  // Add option button
  const addOptionBtn = question.querySelector('.add-option');
  if (addOptionBtn) {
    addOptionBtn.addEventListener('click', function() {
      const groupIndex = this.getAttribute('data-group-index');
      const questionIndex = this.getAttribute('data-question-index');
      const optionsContainer = question.querySelector('.options-container');
      const optionIndex = optionsContainer.querySelectorAll('.option-item').length;
      
      const optionTemplate = `
        <div class="option-item" data-option-index="${optionIndex}">
          <div class="form-row align-items-center">
            <div class="col-md-6">
              <input type="text" class="form-control" placeholder="Option Text" name="groups[${groupIndex}][questions][${questionIndex}][options][${optionIndex}][text]" required>
            </div>
            <div class="col-md-3">
              <input type="number" class="form-control" placeholder="Score" name="groups[${groupIndex}][questions][${questionIndex}][options][${optionIndex}][score]" min="0" max="100">
            </div>
            <div class="col-md-3">
              <button type="button" class="btn btn-sm btn-outline-danger remove-option">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      
      optionsContainer.insertAdjacentHTML('beforeend', optionTemplate);
      
      // Initialize the new option's buttons
      initOptionButtons(optionsContainer.querySelector(`.option-item[data-option-index="${optionIndex}"]`));
    });
  }
  
  // Remove question button
  const removeQuestionBtn = question.querySelector('.remove-question');
  if (removeQuestionBtn) {
    removeQuestionBtn.addEventListener('click', function() {
      if (confirm('Are you sure you want to remove this question?')) {
        question.remove();
      }
    });
  }
  
  // Initialize existing options
  question.querySelectorAll('.option-item').forEach(option => {
    initOptionButtons(option);
  });
}

/**
 * Initialize buttons for an option
 * @param {HTMLElement} option - The option element
 */
function initOptionButtons(option) {
  // Remove option button
  const removeOptionBtn = option.querySelector('.remove-option');
  if (removeOptionBtn) {
    removeOptionBtn.addEventListener('click', function() {
      option.remove();
    });
  }
}

/**
 * Initialize file upload functionality
 */
function initFileUpload() {
  const dropZones = document.querySelectorAll('.document-drop-zone');
  
  dropZones.forEach(zone => {
    const input = zone.querySelector('input[type="file"]');
    const preview = zone.querySelector('.document-preview');
    
    if (!input) return;
    
    // Click on drop zone to trigger file input
    zone.addEventListener('click', function() {
      input.click();
    });
    
    // Handle file selection
    input.addEventListener('change', function() {
      handleFiles(this.files);
    });
    
    // Handle drag and drop
    zone.addEventListener('dragover', function(e) {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('dragover');
    });
    
    zone.addEventListener('dragleave', function(e) {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('dragover');
    });
    
    zone.addEventListener('drop', function(e) {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('dragover');
      
      if (e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        handleFiles(e.dataTransfer.files);
      }
    });
    
    /**
     * Handle the selected files
     * @param {FileList} files - The selected files
     */
    function handleFiles(files) {
      if (!preview) return;
      
      // Clear preview
      preview.innerHTML = '';
      
      // Display file information
      Array.from(files).forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.className = 'document-item';
        
        const fileName = document.createElement('span');
        fileName.className = 'document-name';
        fileName.textContent = file.name;
        
        const fileSize = document.createElement('span');
        fileSize.className = 'document-size';
        fileSize.textContent = formatFileSize(file.size);
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'document-remove';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.addEventListener('click', function(e) {
          e.stopPropagation();
          fileItem.remove();
          
          // Reset file input
          input.value = '';
        });
        
        fileItem.appendChild(fileName);
        fileItem.appendChild(fileSize);
        fileItem.appendChild(removeBtn);
        
        preview.appendChild(fileItem);
      });
    }
    
    /**
     * Format file size in human-readable format
     * @param {number} bytes - File size in bytes
     * @returns {string} Formatted file size
     */
    function formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
  });
}

/**
 * Initialize notifications functionality
 */
function initNotifications() {
  // Close notification buttons
  const closeButtons = document.querySelectorAll('.notification-close');
  
  closeButtons.forEach(button => {
    button.addEventListener('click', function() {
      const notification = this.closest('.notification');
      if (notification) {
        notification.classList.add('notification-hiding');
        
        // Remove notification after animation
        setTimeout(() => {
          notification.remove();
        }, 300);
      }
    });
  });
}

/**
 * Initialize dashboard-specific functionality
 */
function initDashboard() {
  // Placeholder for dashboard-specific initialization
  console.log('Dashboard initialized');
  
  // Example: Initialize dashboard charts
  initDashboardCharts();
}

/**
 * Initialize dashboard charts
 * Note: This is a placeholder. In a real implementation, you would use a library like Chart.js or ApexCharts
 */
function initDashboardCharts() {
  // Placeholder for dashboard charts initialization
  console.log('Dashboard charts initialized');
}

/**
 * Initialize audit listing functionality
 */
function initAuditListing() {
  // Filter toggle
  const filterToggle = document.querySelector('.filter-toggle');
  const filterPanel = document.querySelector('.filter-panel');
  
  if (filterToggle && filterPanel) {
    filterToggle.addEventListener('click', function() {
      filterPanel.classList.toggle('show');
    });
  }
  
  // Reset filters
  const resetFiltersBtn = document.querySelector('.reset-filters');
  
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', function() {
      const filterForm = this.closest('form');
      if (filterForm) {
        filterForm.reset();
      }
    });
  }
}

/**
 * Initialize checklist builder functionality
 */
function initChecklistBuilder() {
  // Placeholder for checklist builder initialization
  console.log('Checklist builder initialized');
}

/**
 * Initialize audit execution functionality
 */
function initAuditExecution() {
  // Placeholder for audit execution initialization
  console.log('Audit execution initialized');
}

/**
 * Initialize findings management functionality
 */
function initFindingsManagement() {
  // Placeholder for findings management initialization
  console.log('Findings management initialized');
}

/**
 * Initialize CAPA management functionality
 */
function initCapaManagement() {
  // Placeholder for CAPA management initialization
  console.log('CAPA management initialized');
}

/**
 * Show a notification
 * @param {string} message - The notification message
 * @param {string} type - The notification type (success, error, warning, info)
 * @param {number} duration - The duration in milliseconds before auto-hiding (0 for no auto-hide)
 */
function showNotification(message, type = 'info', duration = 5000) {
  // Create notification container if it doesn't exist
  let container = document.querySelector('.notifications-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'notifications-container';
    document.body.appendChild(container);
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  
  const content = document.createElement('div');
  content.className = 'notification-content';
  content.textContent = message;
  
  const closeBtn = document.createElement('button');
  closeBtn.className = 'notification-close';
  closeBtn.innerHTML = '&times;';
  closeBtn.addEventListener('click', function() {
    notification.classList.add('notification-hiding');
    
    // Remove notification after animation
    setTimeout(() => {
      notification.remove();
    }, 300);
  });
  
  notification.appendChild(content);
  notification.appendChild(closeBtn);
  
  // Add notification to container
  container.appendChild(notification);
  
  // Show notification with animation
  setTimeout(() => {
    notification.classList.add('notification-show');
  }, 10);
  
  // Auto-hide notification after duration
  if (duration > 0) {
    setTimeout(() => {
      if (notification.parentNode) {
        notification.classList.add('notification-hiding');
        
        // Remove notification after animation
        setTimeout(() => {
          if (notification.parentNode) {
            notification.remove();
          }
        }, 300);
      }
    }, duration);
  }
  
  return notification;
}

/**
 * Format a date string
 * @param {string|Date} date - The date to format
 * @param {string} format - The format string (default: 'YYYY-MM-DD')
 * @returns {string} Formatted date string
 */
function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date);
  
  if (isNaN(d.getTime())) {
    return '';
  }
  
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

/**
 * Parse a query string into an object
 * @param {string} queryString - The query string to parse
 * @returns {Object} Parsed query parameters
 */
function parseQueryString(queryString) {
  const params = {};
  const queries = queryString.substring(1).split('&');
  
  for (let i = 0; i < queries.length; i++) {
    const pair = queries[i].split('=');
    params[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || '');
  }
  
  return params;
}

/**
 * Build a query string from an object
 * @param {Object} params - The parameters object
 * @returns {string} Query string
 */
function buildQueryString(params) {
  return Object.keys(params)
    .filter(key => params[key] !== '' && params[key] !== null && params[key] !== undefined)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
}

/**
 * Make an AJAX request
 * @param {string} url - The URL to request
 * @param {Object} options - Request options
 * @returns {Promise} Promise resolving to the response
 */
function ajax(url, options = {}) {
  const defaultOptions = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'same-origin'
  };
  
  const requestOptions = { ...defaultOptions, ...options };
  
  if (requestOptions.body && typeof requestOptions.body === 'object') {
    requestOptions.body = JSON.stringify(requestOptions.body);
  }
  
  return fetch(url, requestOptions)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return response.json();
      }
      
      return response.text();
    });
}

/**
 * Debounce a function
 * @param {Function} func - The function to debounce
 * @param {number} wait - The debounce wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
  let timeout;
  
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}