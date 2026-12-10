const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pecDesktop", {
  onFile(callback) {
    ipcRenderer.on("file", (_e, name, data) => callback(name, data));
    ipcRenderer.send("ready");
  }
});
