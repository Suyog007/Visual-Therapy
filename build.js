var electronInstaller = require('electron-winstaller');
var settings = {
    appDirectory: './build/AmblyoGames-win32-ia32',
    outputDirectory: './build/AmblyoGames-installers',
    authors: 'Suyog',
    exe: './AmblyoGames.exe',
    description: 'Visual Therapy application'
};
resultPromise = electronInstaller.createWindowsInstaller(settings);
resultPromise.then(() => {
console.log("Successfully created installer");
}, (e) => {
console.log(`FUCK!!: ${e.message}`)
});