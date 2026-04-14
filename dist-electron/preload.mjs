"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
  // You can expose other APTs you need here.
  // ...
});
electron.contextBridge.exposeInMainWorld("electronAPI", {
  openFolderDialog: (options) => electron.ipcRenderer.invoke("open-folder-dialog", options)
});
electron.contextBridge.exposeInMainWorld("excelSearch", {
  searchByKeyword: (folderPath, keyword) => electron.ipcRenderer.invoke("search-excel-by-keyword", folderPath, keyword)
});
electron.contextBridge.exposeInMainWorld("serialfuc", {
  searchSerialPort: () => electron.ipcRenderer.invoke("search-serial-port"),
  openSerialPort: (port) => electron.ipcRenderer.invoke("open-serial-port", port)
});
electron.contextBridge.exposeInMainWorld("excelOpen", {
  openExcelWithDefaultApp: (filePath) => electron.ipcRenderer.invoke("open-excel-with-default-app", filePath)
});
