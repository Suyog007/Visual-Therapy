const {app,globalShortcut, ipcMain, BrowserWindow, session, dialog , Menu} = require('electron')
// const path = require('path')

require('electron-reload')(__dirname);
// require('electron-reload')(__dirname, {
//         electron: path.join(__dirname, 'node_modules', '.bin', 'electron')
//      });


function createWindow () {
  const win = new BrowserWindow({
    width: 810,
    height: 650,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      enableRemoteModule: true
    }
  })

  win.loadFile('html/calibration.html')
  win.maximize();
  win.show();
}
// Menu.setApplicationMenu(false)
app.whenReady().then(() => {
  globalShortcut.register('Control+H', () => {

    const win = new BrowserWindow({
      width: 810,
      height: 650,
      autoHideMenuBar: true,
      webPreferences: {
        nodeIntegration: true,
        enableRemoteModule: true
      }
    })
  
    win.loadFile('html/helpPage.html')
  })
}).then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
