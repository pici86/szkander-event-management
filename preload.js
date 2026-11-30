const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('semStore', {
  read: () => ipcRenderer.sendSync('sem-store-read'),
  write: (value) => ipcRenderer.sendSync('sem-store-save', value),
  backup: () => ipcRenderer.invoke('sem-backup-now')
});
