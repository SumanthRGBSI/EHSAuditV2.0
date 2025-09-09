(function(){
  if (typeof Chart === 'undefined') return;

  const ctx = (id) => {
    const c = document.getElementById(id);
    return c ? c.getContext('2d') : null;
  };

  const colors = {
    primary: '#2b6cb0',
    success: '#2f855a',
    warning: '#dd6b20',
    danger: '#c53030',
    muted: '#9ca3af'
  };

  const pie = ctx('auditStatusChart');
  if (pie) new Chart(pie, { type: 'doughnut', data: { labels: ['Completed','In Progress','Scheduled','Overdue','Pending'], datasets: [{ data: [25,18,12,8,5], backgroundColor: [colors.success, colors.primary, colors.muted, colors.danger, colors.warning] }] }, options: { legend: { position: 'bottom' } } });

  const bar1 = ctx('findingsByCategoryChart');
  if (bar1) new Chart(bar1, { type: 'bar', data: { labels: ['Safety','Quality','Environment','Training','Process'], datasets: [{ label: 'Findings', data: [38,24,31,19,14], backgroundColor: colors.primary }] }, options: { legend: { display: false } } });

  const line = ctx('auditScoreTrendChart');
  if (line) new Chart(line, { type: 'line', data: { labels: ['Mar','Apr','May','Jun','Jul','Aug'], datasets: [{ label: 'Score', data: [78,82,80,85,88,90], borderColor: colors.primary, backgroundColor: 'rgba(43,108,176,.1)', fill: true }] }, options: { legend: { display: false } } });

  const bar2 = ctx('findingsSeverityChart');
  if (bar2) new Chart(bar2, { type: 'horizontalBar', data: { labels: ['Low','Medium','High','Critical'], datasets: [{ label: 'Count', data: [52,38,26,10], backgroundColor: [colors.muted, colors.warning, colors.danger, '#7e22ce'] }] }, options: { legend: { display: false } } });
})();
