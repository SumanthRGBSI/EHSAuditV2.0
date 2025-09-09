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
})();
