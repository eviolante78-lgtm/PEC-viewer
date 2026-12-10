const { app, BrowserWindow, ipcMain, Menu } = require("electron");
const fs = require("fs");
const path = require("path");
let win = null;

const emlFrom = argv => argv.slice(1).find(a => /\.eml$/i.test(a) && fs.existsSync(a));
function send(file) {
  if (!file || !win) return;
  try { win.webContents.send("file", path.basename(file), fs.readFileSync(file)); }
  catch (e) { console.warn(e); }
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", (_e, argv) => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
    send(emlFrom(argv));
  });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({
      width: 900, height: 1000, title: "Lettore PEC", icon: path.join(__dirname, "icon.png"),
      webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, spellcheck: false }
    });
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", e => e.preventDefault());
    ipcMain.once("ready", () => send(emlFrom(process.argv)));
    win.loadFile(path.join(__dirname, "index.html"));
  });
  app.on("window-all-closed", () => app.quit());
}
