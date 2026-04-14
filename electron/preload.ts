import { ipcRenderer, contextBridge } from 'electron'
import type { FileInfo } from '../src/utils/serachkey';
// import { SerialPort } from 'serialport'
import type { SerialPortFormat } from '../src/types/types';
export interface FolderDialogOptions {
  defaultPath?: string;
  title?: string;
  multiSelections?: boolean;
}

export interface ElectronAPI {
  openFolderDialog: (options: FolderDialogOptions) => Promise<string[]>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
    excelSearch: {
      searchByKeyword: (folderPath: string, keyword: string) => Promise<FileInfo[]>;
    };
    serialfuc: {
      searchSerialPort: () => Promise<string[]>;
      openSerialPort: (port: SerialPortFormat) => Promise<any>;
    };
    excelOpen: {
      openExcelWithDefaultApp: (filePath: string) => 
        Promise<{ success: boolean; error?: string }>;
    };
  }
}
// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
  on(...args: Parameters<typeof ipcRenderer.on>) {
    const [channel, listener] = args
    return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
  },
  off(...args: Parameters<typeof ipcRenderer.off>) {
    const [channel, ...omit] = args
    return ipcRenderer.off(channel, ...omit)
  },
  send(...args: Parameters<typeof ipcRenderer.send>) {
    const [channel, ...omit] = args
    return ipcRenderer.send(channel, ...omit)
  },
  invoke(...args: Parameters<typeof ipcRenderer.invoke>) {
    const [channel, ...omit] = args
    return ipcRenderer.invoke(channel, ...omit)
  },  
  // You can expose other APTs you need here.
  // ...
})
contextBridge.exposeInMainWorld('electronAPI', {
  openFolderDialog: (options: FolderDialogOptions) => 
    ipcRenderer.invoke('open-folder-dialog', options)
});

contextBridge.exposeInMainWorld('excelSearch', {
  searchByKeyword: (folderPath: string, keyword: string) => 
    ipcRenderer.invoke('search-excel-by-keyword', folderPath, keyword)
});

contextBridge.exposeInMainWorld('serialfuc', {
  searchSerialPort: () => ipcRenderer.invoke('search-serial-port'),
  openSerialPort: (port: SerialPortFormat) => ipcRenderer.invoke('open-serial-port', port)
});

contextBridge.exposeInMainWorld('excelOpen', {
  openExcelWithDefaultApp: (filePath: string) => 
    ipcRenderer.invoke('open-excel-with-default-app', filePath)
});
