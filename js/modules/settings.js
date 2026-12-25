const ST = window.ST || {}; ST.modules = ST.modules || {};
ST.modules.settings = {
  render(c) {
    const s = ST.storage.getSettings();
    c.innerHTML = `
      <div class="page-header"><h1>Settings</h1></div>
      <div class="settings-grid">
        <section class="panel"><div class="panel-header"><h2>Theme</h2></div><div class="panel-body">
          <select class="input" id="theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Sample Data</h2></div><div class="panel-body">
          <button class="btn btn-primary" id="sample">Load Sample</button>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Backup</h2></div><div class="panel-body">
          <div class="btn-row"><button class="btn btn-primary" id="export">Export JSON</button>
            <label class="btn btn-ghost">Import<input type="file" id="import" accept=".json" hidden></label></div>
        </div></section>
        <section class="panel"><div class="panel-header"><h2>Reset</h2></div><div class="panel-body">
          <button class="btn btn-danger" id="clear">Clear All Data</button>
        </div></section>
      </div>`;
    c.querySelector('#theme').value = s.theme || 'system';
    c.querySelector('#theme').onchange = e => { ST.app.setTheme(e.target.value); ST.utils.toast('Theme updated', 'success'); };
    c.querySelector('#sample').onclick = () => ST.app.loadSample();
    c.querySelector('#export').onclick = () => { ST.utils.downloadJSON(ST.storage.exportAll(), 'stampforge-backup.json'); ST.utils.toast('Exported', 'success'); };
    c.querySelector('#import').onchange = async e => {
      try { const d = JSON.parse(await e.target.files[0].text()); if (confirm('Overwrite?')) { ST.storage.importAll(d); ST.utils.toast('Imported', 'success'); ST.router.navigate('dashboard'); } } catch { ST.utils.toast('Invalid file', 'error'); }
      e.target.value = '';
    };
    c.querySelector('#clear').onclick = () => { if (confirm('Delete all data?')) { ST.storage.clearAll(); ST.utils.toast('Cleared', 'info'); this.render(c); } };
  }
};
window.ST = ST;
