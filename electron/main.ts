import { app, BrowserWindow, dialog, IpcMainInvokeEvent, ipcMain ,OpenDialogOptions, shell} from 'electron'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { searchExcelByKeyword } from '../src/utils/serachkey';
// import { searchSerialPort, openSerialPort } from '../src/utils/serialfuc';
import type { SerialPortFormat } from '../src/types/types';
const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.mjs
// │
process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(process.env.VITE_PUBLIC, 'electron-vite.svg'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      devTools: true,
      webSecurity: false,
      allowRunningInsecureContent: true
    },
  })
  win.webContents.on('before-input-event', (event, input) => {
    // F12 打开开发者工具
    if (input.key === 'F12') {
      // @ts-ignore
      win.webContents.toggleDevTools()
    }
  })
 
  // Test active push message to Renderer-process.
  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', (new Date).toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    // win.loadFile('dist/index.html')
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
interface DialogOptions {
  defaultPath?: string;
  title?: string;
  multiSelections?: boolean;
}

// 打开文件选择对话框
ipcMain.handle('open-folder-dialog', async (
  event: IpcMainInvokeEvent, 
  options: DialogOptions = {}
): Promise<string[]> => {
  const properties: Array<'openDirectory' | 'createDirectory' | 'multiSelections'> = [
    'openDirectory', 
    'createDirectory'
  ];
  
  if (options.multiSelections) {
    properties.push('multiSelections');
  }
  
  const dialogOptions: OpenDialogOptions = {
    properties,
    title: options.title || '选择文件夹'
  };
  
  if (options.defaultPath) {
    dialogOptions.defaultPath = options.defaultPath;
  }
  
  const result = await dialog.showOpenDialog(dialogOptions);
  return result.canceled ? [] : result.filePaths;
});


// 注册IPC处理
ipcMain.handle('search-excel-by-keyword', async (event, folderPath: string, keyword: string) => {
  return await searchExcelByKeyword(folderPath, keyword);
});

ipcMain.handle('open-excel-with-default-app', async (_, filePath: string) => {
  try {
    // 使用系统默认应用打开
    await shell.openPath(filePath);
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : '打开文件失败' 
    };
  }
});
// ipcMain.handle('search-serial-port', async () => {
//   return await searchSerialPort();
// });
// ipcMain.handle('open-serial-port', async (event, port: SerialPortFormat) => {
//   return await openSerialPort(port);
// });
app.whenReady().then(createWindow)
