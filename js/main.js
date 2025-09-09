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
      suggestions.innerHTML = items.map((t,i)=>`<div class=\"autocomplete-item\" role=\"option\" aria-selected=\"${i===0?'true':'false'}\" data-value=\"${t}\">${t}</div>`).join('');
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
        `<span class=\"filter-chip\" data-key=\"${e.k}\">${e.label} <button type=\"button\" aria-label=\"Remove ${e.k} filter\"><i class=\"fas fa-times\"></i></button></span>`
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

  // Audit create wizard
  if (document.body.querySelector('.audit-create')) {
    const form = qs('#createAuditForm');
    const steps = qsa('.wizard-step');
    const stepHeaderItems = qsa('.wizard-step-item');
    const progressInner = qs('.wizard-progress-inner');
    const prevBtn = qs('#prevStepBtn');
    const nextBtn = qs('#nextStepBtn');
    const previewBtn = qs('#previewBtn');
    const createBtn = qs('#createBtn');
    const saveDraftBtn = qs('#saveDraftBtn');

    const LS_KEY = 'auditCreateDraft';
    let current = 0;
    let attachments = [];

    function setStep(idx){
      current = Math.max(0, Math.min(idx, steps.length-1));
      steps.forEach((s,i)=> s.classList.toggle('active', i===current));
      stepHeaderItems.forEach((h,i)=>{
        h.classList.toggle('is-active', i===current);
        h.classList.toggle('is-done', i<current);
        h.setAttribute('aria-current', i===current ? 'step' : 'false');
      });
      const pct = (current/(steps.length-1))*100;
      if (progressInner) progressInner.style.width = pct+'%';
      prevBtn.disabled = current===0;
      nextBtn.style.display = current===steps.length-1 ? 'none' : 'inline-flex';
      createBtn.style.display = current===steps.length-1 ? 'inline-flex' : 'none';
    }

    function validateCurrent(){
      const currStep = steps[current];
      if (!currStep) return true;
      const requireds = qsa('input[required], select[required], textarea[required]', currStep);
      let ok = true;
      requireds.forEach(el => { if (!el.checkValidity()) ok = false; });
      form.classList.add('was-validated');
      return ok;
    }

    function toArrayOptions(select){
      return Array.from(select.options).filter(o=>o.selected).map(o=>o.value);
    }

    function serialize(){
      const data = {
        auditType: qs('#auditType')?.value || '',
        auditReason: toArrayOptions(qs('#auditReason')||{options:[]}),
        auditName: qs('#auditName')?.value || '',
        referenceNumber: qs('#referenceNumber')?.value || '',
        requestDate: qs('#requestDate')?.value || '',
        description: qs('#description')?.value || '',
        scope: qs('input[name="auditScope"]:checked')?.value || 'internal',
        externalOrganization: qs('#externalOrganization')?.value || '',
        auditeeLead: toArrayOptions(qs('#auditeeLead')||{options:[]}),
        location: qs('#location')?.value || '',
        questionnaire: qs('#questionnaire')?.value || '',
        reviewers: toArrayOptions(qs('#reviewers')||{options:[]}),
        phases: qsa('.phase-card').map((card,i)=>({
          type: qs(`#phase${i+1}Type`, card)?.value || '',
          auditors: toArrayOptions(qs(`#phase${i+1}Auditors`, card)||{options:[]}),
          startDate: qs(`#phase${i+1}StartDate`, card)?.value || '',
          submissionDate: qs(`#phase${i+1}SubmissionDate`, card)?.value || ''
        })),
        attachments
      };
      return data;
    }

    function hydrate(data){
      if (!data) return;
      const setVal = (sel, v) => { const el = qs(sel); if (el) el.value = v || ''; };
      setVal('#auditType', data.auditType);
      const rSel = qs('#auditReason'); if (rSel && data.auditReason) Array.from(rSel.options).forEach(o=>o.selected = data.auditReason.includes(o.value));
      setVal('#auditName', data.auditName);
      setVal('#referenceNumber', data.referenceNumber);
      setVal('#requestDate', data.requestDate);
      setVal('#description', data.description);
      const sc = data.scope === 'external' ? qs('#scopeExternal') : qs('#scopeInternal'); sc && (sc.checked = true);
      setVal('#externalOrganization', data.externalOrganization);
      const leadSel = qs('#auditeeLead'); if (leadSel && data.auditeeLead) Array.from(leadSel.options).forEach(o=>o.selected = data.auditeeLead.includes(o.value));
      setVal('#location', data.location);
      setVal('#questionnaire', data.questionnaire);
      const revSel = qs('#reviewers'); if (revSel && data.reviewers) Array.from(revSel.options).forEach(o=>o.selected = data.reviewers.includes(o.value));
      // Phases
      const container = qs('.phase-container');
      if (container && data.phases && data.phases.length>1) {
        for (let i=1;i<data.phases.length;i++) addPhase();
      }
      data.phases && data.phases.forEach((p, i)=>{
        setVal(`#phase${i+1}Type`, p.type);
        const audSel = qs(`#phase${i+1}Auditors`);
        if (audSel) Array.from(audSel.options).forEach(o=>o.selected = (p.auditors||[]).includes(o.value));
        setVal(`#phase${i+1}StartDate`, p.startDate);
        setVal(`#phase${i+1}SubmissionDate`, p.submissionDate);
      });
      // Attachments
      attachments = Array.isArray(data.attachments) ? data.attachments : [];
      renderUploads();
      toggleExternalOrg();
    }

    function saveDraft(){
      try { localStorage.setItem(LS_KEY, JSON.stringify(serialize())); } catch(e) {}
    }
    function loadDraft(){
      try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : null; } catch(e) { return null; }
    }

    // Collapsible cards
    qsa('.card-collapsible [data-collapse]')?.forEach(h => {
      h.addEventListener('click', () => { const card = h.closest('.card-collapsible'); card && card.classList.toggle('collapsed'); });
    });

    // Scope toggle
    const scopeInternal = qs('#scopeInternal');
    const scopeExternal = qs('#scopeExternal');
    const externalOrgGroup = qs('#externalOrgGroup');
    const externalOrganization = qs('#externalOrganization');
    function toggleExternalOrg(){
      if (!externalOrgGroup) return;
      if (scopeExternal && scopeExternal.checked) {
        externalOrgGroup.style.display = 'block';
        externalOrganization && externalOrganization.setAttribute('required', '');
      } else {
        externalOrgGroup.style.display = 'none';
        externalOrganization && externalOrganization.removeAttribute('required');
      }
    }
    scopeInternal && scopeInternal.addEventListener('change', toggleExternalOrg);
    scopeExternal && scopeExternal.addEventListener('change', toggleExternalOrg);

    // Phase add/remove
    const addPhaseBtn = qs('.add-phase');
    const phaseContainer = qs('.phase-container');
    function getPhaseCount(){ return qsa('.phase-card', phaseContainer).length; }
    function addPhase(){
      const n = getPhaseCount()+1;
      const wrap = document.createElement('div');
      wrap.className = 'card mb-3 phase-card';
      wrap.innerHTML = `
        <div class="card-header d-flex justify-content-between align-items-center">
          <h6 class="mb-0">Phase ${n}</h6>
          <button type="button" class="btn btn-sm btn-outline-danger remove-phase" aria-label="Remove phase ${n}"><i class="fas fa-trash"></i></button>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-md-4">
              <div class="form-group">
                <label for="phase${n}Type">Phase Type <span class="text-danger">*</span></label>
                <select class="form-control phase-type" id="phase${n}Type" required>
                  <option value="">Select Phase Type</option>
                  <option value="self">Self Assessment</option>
                  <option value="onsite">Onsite Assessment</option>
                  <option value="offsite">Offsite Assessment</option>
                </select>
                <div class="invalid-feedback">Please select a phase type.</div>
              </div>
            </div>
            <div class="col-md-8">
              <div class="form-group">
                <label for="phase${n}Auditors">Auditors <span class="text-danger">*</span></label>
                <select class="form-control" id="phase${n}Auditors" multiple required>
                  <option value="1">John Doe - EHS Manager</option>
                  <option value="2">Sarah Johnson - Quality Director</option>
                  <option value="3">Michael Chen - Operations Manager</option>
                  <option value="4">Jennifer Lee - Compliance Officer</option>
                  <option value="5">Robert Smith - Safety Specialist</option>
                </select>
                <div class="invalid-feedback">Please select at least one auditor.</div>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <div class="form-group">
                <label for="phase${n}StartDate">Phase Start Date <span class="text-danger">*</span></label>
                <input type="date" class="form-control" id="phase${n}StartDate" required>
                <div class="invalid-feedback">Please provide a start date.</div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-group">
                <label for="phase${n}SubmissionDate">Phase Submission Date <span class="text-danger">*</span></label>
                <input type="date" class="form-control" id="phase${n}SubmissionDate" required>
                <div class="invalid-feedback">Please provide a submission date.</div>
              </div>
            </div>
          </div>
        </div>`;
      phaseContainer && phaseContainer.appendChild(wrap);
    }
    addPhaseBtn && addPhaseBtn.addEventListener('click', addPhase);
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.remove-phase');
      if (btn) { const card = btn.closest('.phase-card'); card && card.remove(); }
    });

    // Auto-generate audit name
    const auditType = qs('#auditType');
    const auditReason = qs('#auditReason');
    const auditName = qs('#auditName');
    function updateAuditName(){
      const t = auditType && auditType.value ? auditType.options[auditType.selectedIndex].text : '';
      const reasons = auditReason ? Array.from(auditReason.options).filter(o=>o.selected).map(o=>o.text) : [];
      if (t && reasons.length) auditName.value = `${t} - ${reasons.join(', ')}`;
    }
    auditType && auditType.addEventListener('change', updateAuditName);
    auditReason && auditReason.addEventListener('change', updateAuditName);

    // Dropzone
    const dropzone = qs('#uploadDropzone');
    const fileInput = qs('#fileInput');
    const triggerFileSelect = qs('#triggerFileSelect');
    const uploadList = qs('#uploadList');
    function renderUploads(){
      if (!uploadList) return;
      uploadList.innerHTML = attachments.map((f,i)=>`<li class="upload-item"><span>${f.name}</span><button type="button" class="btn btn-sm btn-outline-secondary" data-remove="${i}"><i class="fas fa-times"></i></button></li>`).join('');
      qsa('[data-remove]', uploadList).forEach(btn=>{
        btn.addEventListener('click', ()=>{ const idx = +btn.getAttribute('data-remove'); attachments.splice(idx,1); renderUploads(); saveDraft(); });
      });
    }
    function addFiles(files){
      const list = Array.from(files).map(f=>({ name: f.name, size: f.size }));
      attachments.push(...list);
      renderUploads();
      saveDraft();
    }
    dropzone && dropzone.addEventListener('dragover', (e)=>{ e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone && dropzone.addEventListener('dragleave', ()=> dropzone.classList.remove('dragover'));
    dropzone && dropzone.addEventListener('drop', (e)=>{ e.preventDefault(); dropzone.classList.remove('dragover'); addFiles(e.dataTransfer.files); });
    triggerFileSelect && triggerFileSelect.addEventListener('click', ()=> fileInput && fileInput.click());
    fileInput && fileInput.addEventListener('change', ()=> addFiles(fileInput.files));

    // Wizard nav
    prevBtn && prevBtn.addEventListener('click', ()=> setStep(current-1));
    nextBtn && nextBtn.addEventListener('click', ()=> { if (validateCurrent()) setStep(current+1); });

    // Autosave on input changes (debounced)
    let saveTimer;
    form && form.addEventListener('input', ()=>{ clearTimeout(saveTimer); saveTimer = setTimeout(saveDraft, 300); });
    saveDraftBtn && saveDraftBtn.addEventListener('click', saveDraft);
    window.addEventListener('beforeunload', saveDraft);

    // Preview modal
    const modal = qs('#previewModal');
    const previewContent = qs('#previewContent');
    const closePrev = qs('#closePreview');
    const cancelPrev = qs('#cancelPreview');
    const confirmCreate = qs('#confirmCreate');
    function openPreview(){
      const d = serialize();
      const list = (arr) => (arr && arr.length) ? `<ul>${arr.map(x=>`<li>${x}</li>`).join('')}</ul>` : '<span class="text-muted">None</span>';
      const phasesHtml = (d.phases||[]).map((p,i)=>`<li><strong>Phase ${i+1}:</strong> ${p.type||'-'} | Auditors: ${p.auditors?.join(', ')||'-'} | ${p.startDate||'-'} to ${p.submissionDate||'-'}</li>`).join('');
      previewContent.innerHTML = `
        <div class="row">
          <div class="col-md-12"><h4>Summary</h4></div>
          <div class="col-md-6">
            <p><strong>Type:</strong> ${d.auditType||'-'}</p>
            <p><strong>Reasons:</strong> ${d.auditReason?.join(', ')||'-'}</p>
            <p><strong>Name:</strong> ${d.auditName||'-'}</p>
            <p><strong>Request Date:</strong> ${d.requestDate||'-'}</p>
            <p><strong>Reference #:</strong> ${d.referenceNumber||'-'}</p>
          </div>
          <div class="col-md-6">
            <p><strong>Scope:</strong> ${d.scope}</p>
            <p><strong>External Org:</strong> ${d.externalOrganization||'-'}</p>
            <p><strong>Auditee Lead(s):</strong> ${d.auditeeLead?.join(', ')||'-'}</p>
            <p><strong>Location:</strong> ${d.location||'-'}</p>
          </div>
          <div class="col-md-12"><hr></div>
          <div class="col-md-6">
            <p><strong>Questionnaire:</strong> ${d.questionnaire||'-'}</p>
            <p><strong>Reviewers:</strong> ${d.reviewers?.join(', ')||'-'}</p>
          </div>
          <div class="col-md-6">
            <p><strong>Attachments:</strong></p>
            ${list((d.attachments||[]).map(a=>a.name))}
          </div>
          <div class="col-md-12">
            <p><strong>Phases:</strong></p>
            <ul>${phasesHtml}</ul>
          </div>
        </div>`;
      modal && modal.classList.add('open');
    }
    function closePreview(){ modal && modal.classList.remove('open'); }
    previewBtn && previewBtn.addEventListener('click', () => { if (validateCurrent()) openPreview(); });
    closePrev && closePrev.addEventListener('click', closePreview);
    cancelPrev && cancelPrev.addEventListener('click', closePreview);

    // Create
    function submitAll(){
      // Validate all steps
      let allValid = true;
      const prevCurrent = current;
      for (let i=0;i<steps.length;i++){ current=i; if (!validateCurrent()) { allValid=false; setStep(i); break; } }
      current = prevCurrent;
      if (!allValid) return;
      saveDraft();
      // Simulate creation
      localStorage.removeItem(LS_KEY);
      window.location.href = 'audit-listing.html';
    }
    confirmCreate && confirmCreate.addEventListener('click', submitAll);

    form && form.addEventListener('submit', (e)=>{ e.preventDefault(); submitAll(); });

    // Init
    setStep(0);
    hydrate(loadDraft());
    toggleExternalOrg();
  }

  // CAPA view interactions
  if (document.body.querySelector('.capa-view')) {
    const printBtn = document.getElementById('printBtn');
    const exportBtn = document.getElementById('exportActionsBtn');
    const commentForm = document.getElementById('commentForm');
    const commentInput = document.getElementById('commentInput');
    const commentList = document.getElementById('commentList');

    printBtn && printBtn.addEventListener('click', () => window.print());

    function exportActionsCSV(){
      const tables = Array.from(document.querySelectorAll('.capa-actions-table'));
      const rows = [];
      tables.forEach(t => {
        const headers = Array.from(t.querySelectorAll('thead th')).map(th => th.textContent.trim());
        rows.push(headers.join(','));
        t.querySelectorAll('tbody tr').forEach(tr => {
          const cols = Array.from(tr.children).map(td => {
            const text = td.textContent.replace(/\s+/g,' ').trim();
            return '"'+text.replace(/"/g,'""')+'"';
          });
          rows.push(cols.join(','));
        });
        rows.push('');
      });
      const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'capa-actions.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    exportBtn && exportBtn.addEventListener('click', exportActionsCSV);

    commentForm && commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (commentInput?.value || '').trim();
      if (!val) return;
      const li = document.createElement('li');
      li.className = 'comment-item';
      const ts = new Date();
      const stamp = `${ts.getFullYear()}-${String(ts.getMonth()+1).padStart(2,'0')}-${String(ts.getDate()).padStart(2,'0')} ${String(ts.getHours()).padStart(2,'0')}:${String(ts.getMinutes()).padStart(2,'0')}`;
      li.innerHTML = `<div class="comment-header"><strong>John Doe</strong> <span class="text-muted">• ${stamp}</span></div><div>${val}</div>`;
      commentList && commentList.appendChild(li);
      commentInput.value = '';
    });

    // Ensure collapsible sections work
    document.querySelectorAll('.card-collapsible [data-collapse]')?.forEach(h => {
      h.addEventListener('click', () => { const card = h.closest('.card-collapsible'); card && card.classList.toggle('collapsed'); });
    });
  }
})();
