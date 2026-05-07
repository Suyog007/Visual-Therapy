import { defineConfig } from 'vite';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'fs';

function copyDir(src, dest) {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const srcPath = resolve(src, entry);
    const destPath = resolve(dest, entry);
    if (statSync(srcPath).isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
    }
  }
}

function copyStaticAssets() {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const outDir = resolve(__dirname, 'dist');

      // Copy directories
      copyDir(resolve(__dirname, 'js'), resolve(outDir, 'js'));
      copyDir(resolve(__dirname, 'css'), resolve(outDir, 'css'));
      copyDir(resolve(__dirname, 'images'), resolve(outDir, 'images'));

      // Copy JSON config files
      copyFileSync(resolve(__dirname, 'theme.json'), resolve(outDir, 'theme.json'));
      copyFileSync(resolve(__dirname, 'displayName.json'), resolve(outDir, 'displayName.json'));

      // Copy audio files and JSON from html/
      const htmlDir = resolve(__dirname, 'html');
      const htmlOutDir = resolve(outDir, 'html');
      mkdirSync(htmlOutDir, { recursive: true });
      for (const file of readdirSync(htmlDir)) {
        if (file.endsWith('.wav') || file.endsWith('.mp3') || file.endsWith('.json')) {
          copyFileSync(resolve(htmlDir, file), resolve(htmlOutDir, file));
        }
      }

      // Copy chart subdirectory JSON/levels if exists
      const chartLevelDir = resolve(htmlDir, 'chart', 'letter_chart');
      if (existsSync(chartLevelDir)) {
        const chartLevelOutDir = resolve(htmlOutDir, 'chart', 'letter_chart');
        mkdirSync(chartLevelOutDir, { recursive: true });
        for (const file of readdirSync(chartLevelDir)) {
          if (file.endsWith('.json')) {
            copyFileSync(resolve(chartLevelDir, file), resolve(chartLevelOutDir, file));
          }
        }
      }

      console.log('Static assets copied successfully.');
    },
  };
}

export default defineConfig({
  root: '.',
  plugins: [copyStaticAssets()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        calibration: resolve(__dirname, 'html/calibration.html'),
        colorcalibration: resolve(__dirname, 'html/colorcalibration.html'),
        themePage: resolve(__dirname, 'html/themePage.html'),
        selectLevel: resolve(__dirname, 'html/select_level.html'),
        mainPage: resolve(__dirname, 'html/mainPage.html'),
        helpPage: resolve(__dirname, 'html/helpPage.html'),
        gamelist: resolve(__dirname, 'html/gamelist.html'),
        gamesGamelist: resolve(__dirname, 'html/games/gamelist.html'),
        backButton: resolve(__dirname, 'html/BackButtonGeneric.html'),
        pingPong: resolve(__dirname, 'html/PingPong.html'),
        flappyBird: resolve(__dirname, 'html/FlappyBird.html'),
        snake: resolve(__dirname, 'html/Snake.html'),
        brickBreaker: resolve(__dirname, 'html/BrickBreaker.html'),
        fruitCatch: resolve(__dirname, 'html/FruitCatch.html'),
        goalie: resolve(__dirname, 'html/Goalie.html'),
        pacman: resolve(__dirname, 'html/Pacman.html'),
        findTheTarget: resolve(__dirname, 'html/FindTheTarget.html'),
        followTheLetters: resolve(__dirname, 'html/FollowTheLetters.html'),
        captureTheTarget: resolve(__dirname, 'html/CaptureTheTarget.html'),
        flipTheLetter: resolve(__dirname, 'html/FlipTheLetter.html'),
        pursuit: resolve(__dirname, 'html/Pursuit.html'),
        saccade: resolve(__dirname, 'html/Saccade.html'),
        chartWithAlphabets: resolve(__dirname, 'html/chart_with_alphabets.html'),
        space: resolve(__dirname, 'html/space.html'),
        tetris: resolve(__dirname, 'html/tetris.html'),
        barChart: resolve(__dirname, 'html/BarChart.html'),
        letterChart: resolve(__dirname, 'html/LetterChart.html'),
        peripheralChart: resolve(__dirname, 'html/PeripheralChart.html'),
        saccadicChart: resolve(__dirname, 'html/SaccadicChart.html'),
        letterChartAlphabets: resolve(__dirname, 'html/chart/letter_chart/chart_with_alphabets.html'),
        letterChartSaccadic: resolve(__dirname, 'html/chart/letter_chart/saccadic_chart.html'),
        letterChartSelectFont: resolve(__dirname, 'html/chart/letter_chart/select_font.html'),
        peripheralChartAlphabets: resolve(__dirname, 'html/chart/peripheral_chart/chart_with_alphabets.html'),
        peripheralChartSelectFont: resolve(__dirname, 'html/chart/peripheral_chart/select_font.html'),
        monocular: resolve(__dirname, 'html/monocular/monocular.html'),
        monocularFontSelection: resolve(__dirname, 'html/monocular/monocular_font_selection.html'),
        monocularTachitoscopeGameSelection: resolve(__dirname, 'html/monocular/tachitoscope/game_selection.html'),
        monocularTachitoscopePursuits: resolve(__dirname, 'html/monocular/tachitoscope/pursuits/pursuits.html'),
        monocularTachitoscopeSaccade: resolve(__dirname, 'html/monocular/tachitoscope/saccade.html'),
        monocularTachitoscopeSaccadeGame: resolve(__dirname, 'html/monocular/tachitoscope/saccade/saccade.html'),
        gamesCatchFruit: resolve(__dirname, 'html/games/catch_fruit.html'),
      },
    },
    outDir: 'dist',
  },
});
