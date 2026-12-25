document.addEventListener('DOMContentLoaded', () => {
  ST.router.register('dashboard', el => ST.modules.dashboard.render(el));
  ST.router.register('items', el => ST.modules.items.render(el));
  ST.router.register('logs', el => ST.modules.logs.render(el));
  ST.router.register('settings', el => ST.modules.settings.render(el));
  ST.app.init();
});
