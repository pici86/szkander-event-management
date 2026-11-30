const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let dataDir, dbFile;
function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function portableDataDir() {
  const exeDir = process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.execPath);
  const preferred = path.join(exeDir, 'Szkander_Event_Management_Adatok');
  try { ensureDir(preferred); fs.accessSync(preferred, fs.constants.W_OK); return preferred; }
  catch {
    const fallback = path.join(app.getPath('documents'), 'Szkander_Event_Management_Adatok');
    ensureDir(fallback); return fallback;
  }
}
function atomicWrite(file, value) {
  const temp = file + '.tmp';
  fs.writeFileSync(temp, value, { encoding: 'utf8', flag: 'w' });
  try { if (fs.existsSync(file)) fs.copyFileSync(file, file + '.bak'); } catch {}
  fs.renameSync(temp, file);
}
function readStore() {
  try { return fs.readFileSync(dbFile, 'utf8'); }
  catch {
    try { return fs.readFileSync(dbFile + '.bak', 'utf8'); }
    catch { return ''; }
  }
}
ipcMain.on('sem-store-read', event => { event.returnValue = readStore(); });
ipcMain.on('sem-store-save', (event, value) => {
  try {
    if (typeof value !== 'string') throw new Error('Érvénytelen mentési adat.');
    JSON.parse(value);
    atomicWrite(dbFile, value);
    event.returnValue = { ok: true };
  } catch (err) { event.returnValue = { ok: false, error: err.message }; }
});
ipcMain.handle('sem-backup-now', async () => {
  try {
    const dest = await dialog.showSaveDialog({ title: 'Versenyadatok biztonsági mentése', defaultPath: 'Szkander_Event_Mentés.json', filters: [{ name: 'JSON mentés', extensions: ['json'] }] });
    if (dest.canceled || !dest.filePath) return { canceled: true };
    if (!fs.existsSync(dbFile)) atomicWrite(dbFile, '{}');
    fs.copyFileSync(dbFile, dest.filePath);
    return { ok: true, path: dest.filePath };
  } catch (e) { return { ok: false, error: e.message }; }
});
function createMainWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 1024, minHeight: 680,
    autoHideMenuBar: true, show: false, backgroundColor: '#10213a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false, contextIsolation: true, sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => url.startsWith('file://') ? { action: 'allow' } : { action: 'deny' });
  win.webContents.on('will-navigate', (event, url) => { if (!url.startsWith('file://')) event.preventDefault(); });
}
app.whenReady().then(() => {
  dataDir = portableDataDir();
  app.setPath('userData', dataDir);
  app.setPath('sessionData', path.join(dataDir, 'session'));
  dbFile = path.join(dataDir, 'versenyadatok.json');
  createMainWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createMainWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
