(function(){
  const qs = (s, p=document) => p.querySelector(s);
  const qsa = (s, p=document) => Array.from(p.querySelectorAll(s));

  // Mobile navbar toggle
  const toggle = qs('.navbar-toggle');
  const nav = qs('.navbar');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  // Sidebar toggle for mobile
  const sidebar = qs('.sidebar');
  const sidebarToggle = qs('.sidebar-toggle');
  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Simple dropdown toggle
  qsa('.dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const menu = btn.parentElement && btn.parentElement.querySelector('.dropdown-menu');
      if (menu) menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    });
  });

  // Tabs behavior (generic)
  qsa('.nav-tabs').forEach(tabs => {
    const links = qsa('.nav-link', tabs);
    const contentSel = tabs.getAttribute('data-tab-content');
    const contentRoot = contentSel ? qs(contentSel) : tabs.nextElementSibling;
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetSel = link.getAttribute('href');
        if (!targetSel || !contentRoot) return;
        const targetPane = qs(targetSel, contentRoot);
        // update links
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        links.forEach(l => l.setAttribute('aria-selected', l === link ? 'true' : 'false'));
        // update panes
        qsa('.tab-pane', contentRoot).forEach(p => p.classList.remove('active'));
        if (targetPane) targetPane.classList.add('active');
        document.dispatchEvent(new CustomEvent('tab:changed'));
      });
    });
  });

  // Audit listing specific logic
  if (document.body.querySelector('.audit-listing')) {
    const filterForm = qs('#auditFilters');
    const clearAllBtn = qs('#clearAllFilters');
    const cancelBtn = qs('#cancelFilters');
    const filterPanel = qs('.filter-panel');
    const filterToggleBtn = qs('.filter-toggle');
    const activeFiltersWrap = qs('#activeFilters');
    const resultsSummary = qs('#resultsSummary');
    const searchInput = qs('#filterSearch');
    const searchClear = qs('#searchClear');
    const suggestions = qs('#searchSuggestions');

    const getActivePane = () => qs('.tab-pane.active') || qsa('.tab-pane')[0];
    const getRows = (pane) => qsa('tbody tr', pane);
    const allRows = () => qsa('.tab-pane tbody tr');

    // Build search index
    const searchIndex = Array.from(new Set(allRows().flatMap(r => {
      const id = (r.getAttribute('data-id')||'').toLowerCase();
      const name = (r.getAttribute('data-name')||'').toLowerCase();
      const dept = (r.getAttribute('data-department')||'').toLowerCase();
      const auditors = (r.getAttribute('data-auditors')||'').toLowerCase().split(',');
      return [id, name, dept, ...auditors];
    }).filter(Boolean)));

    function showSuggestions(query){
      if (!query) { suggestions.style.display = 'none'; suggestions.innerHTML = ''; return; }
      const q = query.toLowerCase();
      const items = searchIndex.filter(s => s.includes(q)).slice(0, 8);
      if (!items.length) { suggestions.style.display = 'none'; suggestions.innerHTML = ''; return; }
      suggestions.innerHTML = items.map((t,i)=>`<div class="autocomplete-item" role="option" aria-selected="${i===0?'true':'false'}" data-value="${t}">${t}</div>`).join('');
      suggestions.style.display = 'block';
    }

    suggestions && suggestions.addEventListener('click', (e)=>{
      const item = e.target.closest('.autocomplete-item');
      if (!item) return;
      const val = item.getAttribute('data-value');
      searchInput.value = val;
      suggestions.style.display = 'none';
      applyFilters();
    });

    searchInput && searchInput.addEventListener('input', () => {
      showSuggestions(searchInput.value.trim());
      applyFilters();
    });

    searchInput && searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { suggestions.style.display = 'none'; }
      if (e.key === 'Enter') { suggestions.style.display = 'none'; }
    });

    searchClear && searchClear.addEventListener('click', () => {
      searchInput.value = '';
      suggestions.style.display = 'none';
      applyFilters();
    });

    function readFilters(){
      const f = {
        status: (qs('#filterStatus')?.value || '').toLowerCase(),
        type: (qs('#filterType')?.value || '').toLowerCase(),
        auditor: (qs('#filterAuditor')?.value || '').toLowerCase(),
        department: (qs('#filterDepartment')?.value || '').toLowerCase(),
        priority: (qs('#filterPriority')?.value || '').toLowerCase(),
        from: (qs('#filterDateFrom')?.value || ''),
        to: (qs('#filterDateTo')?.value || ''),
        search: (qs('#filterSearch')?.value || '').toLowerCase().trim()
      };
      return f;
    }

    function buildChips(filters){
      if (!activeFiltersWrap) return 0;
      const entries = [];
      if (filters.search) entries.push({k:'search', label:`Search: ${filters.search}`});
      if (filters.status) entries.push({k:'status', label:`Status: ${filters.status}`});
      if (filters.type) entries.push({k:'type', label:`Type: ${filters.type}`});
      if (filters.auditor) entries.push({k:'auditor', label:`Auditor: ${filters.auditor}`});
      if (filters.department) entries.push({k:'department', label:`Department: ${filters.department}`});
      if (filters.priority) entries.push({k:'priority', label:`Priority: ${filters.priority}`});
      if (filters.from || filters.to) entries.push({k:'date', label:`Date: ${filters.from || '...'} to ${filters.to || '...'}`});
      activeFiltersWrap.innerHTML = entries.map(e => (
        `<span class="filter-chip" data-key="${e.k}">${e.label} <button type="button" aria-label="Remove ${e.k} filter"><i class="fas fa-times"></i></button></span>`
      )).join('');
      // Bind remove
      qsa('.filter-chip button', activeFiltersWrap).forEach(btn => {
        btn.addEventListener('click', () => {
          const chip = btn.closest('.filter-chip');
          const key = chip?.getAttribute('data-key');
          if (!key) return;
          if (key === 'search') searchInput.value = '';
          if (key === 'status') qs('#filterStatus').value = '';
          if (key === 'type') qs('#filterType').value = '';
          if (key === 'auditor') qs('#filterAuditor').value = '';
          if (key === 'department') qs('#filterDepartment').value = '';
          if (key === 'priority') qs('#filterPriority').value = '';
          if (key === 'date') { qs('#filterDateFrom').value = ''; qs('#filterDateTo').value = ''; }
          applyFilters();
        });
      });
      return entries.length;
    }

    function dateInRange(row, from, to){
      const dates = ['data-req','data-resp','data-sub']
        .map(a => row.getAttribute(a))
        .filter(Boolean)
        .map(d => new Date(d+'T00:00:00'));
      if (!dates.length) return true;
      const fromD = from ? new Date(from+'T00:00:00') : null;
      const toD = to ? new Date(to+'T23:59:59') : null;
      return dates.some(dt => {
        if (fromD && dt < fromD) return false;
        if (toD && dt > toD) return false;
        return true;
      });
    }

    function rowMatches(row, f){
      if (f.status && (row.getAttribute('data-status')||'') !== f.status) return false;
      if (f.type && (row.getAttribute('data-type')||'') !== f.type) return false;
      if (f.priority && (row.getAttribute('data-priority')||'') !== f.priority) return false;
      if (f.department && (row.getAttribute('data-department')||'') !== f.department) return false;
      if (f.auditor) {
        const auds = (row.getAttribute('data-auditors')||'');
        if (!auds.split(',').includes(f.auditor)) return false;
      }
      if ((f.from || f.to) && !dateInRange(row, f.from, f.to)) return false;
      if (f.search) {
        const needle = f.search;
        const hay = [
          (row.getAttribute('data-id')||'').toLowerCase(),
          (row.getAttribute('data-name')||'').toLowerCase(),
          (row.getAttribute('data-department')||'').toLowerCase(),
          (row.getAttribute('data-auditors')||'').toLowerCase()
        ].join(' ');
        if (!hay.includes(needle)) return false;
      }
      return true;
    }

    function updateSummary(visible, total, filtersCount){
      if (!resultsSummary) return;
      resultsSummary.textContent = `Showing ${visible} of ${total} audits • ${filtersCount} filters applied`;
    }

    function applyFilters(){
      const pane = getActivePane();
      if (!pane) return;
      const rows = getRows(pane);
      const total = rows.length;
      const f = readFilters();
      const filtersCount = buildChips(f);
      let visible = 0;
      rows.forEach(r => {
        const match = rowMatches(r, f);
        r.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      updateSummary(visible, total, filtersCount);
    }

    // Hook up form events
    filterForm && filterForm.addEventListener('submit', (e) => { e.preventDefault(); applyFilters(); });
    qsa('#filterStatus,#filterType,#filterAuditor,#filterDepartment,#filterPriority,#filterDateFrom,#filterDateTo').forEach(el => {
      el && el.addEventListener('change', applyFilters);
    });

    // Clear / Cancel
    clearAllBtn && clearAllBtn.addEventListener('click', () => {
      filterForm && filterForm.reset();
      if (searchInput) searchInput.value = '';
      applyFilters();
    });
    cancelBtn && cancelBtn.addEventListener('click', () => {
      filterPanel && filterPanel.classList.toggle('collapsed');
    });
    filterToggleBtn && filterToggleBtn.addEventListener('click', () => {
      filterPanel && filterPanel.classList.toggle('collapsed');
    });

    document.addEventListener('tab:changed', applyFilters);

    // Initial apply
    applyFilters();
  }
})();
