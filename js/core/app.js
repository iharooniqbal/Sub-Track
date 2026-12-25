const ST = window.ST || {};
ST.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    ST.router.init();
  },
  applyTheme() {
    let t = ST.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = ST.storage.getSettings(); s.theme = theme; ST.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    ST.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for SubTrack' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    ST.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    ST.utils.toast('Sample data loaded', 'success');
    ST.router.navigate('dashboard');
  }
};
window.ST = ST;
