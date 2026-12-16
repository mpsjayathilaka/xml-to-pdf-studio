const fs = require('fs');
const path = require('path');

const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');
const icon512 = path.join(__dirname, '..', 'www', 'icons', 'icon-512.png');

if (fs.existsSync(resDir) && fs.existsSync(icon512)) {
  const mipmapDirs = [
    'mipmap-mdpi',
    'mipmap-hdpi',
    'mipmap-xhdpi',
    'mipmap-xxhdpi',
    'mipmap-xxxhdpi'
  ];
  for (const dir of mipmapDirs) {
    const targetDir = path.join(resDir, dir);
    if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
    fs.copyFileSync(icon512, path.join(targetDir, 'ic_launcher.png'));
    fs.copyFileSync(icon512, path.join(targetDir, 'ic_launcher_round.png'));
    fs.copyFileSync(icon512, path.join(targetDir, 'ic_launcher_foreground.png'));
  }
  console.log('Patched Android launcher icons.');
}

// Update versionName from GitHub run number if present
const buildGradlePath = path.join(__dirname, '..', 'android', 'app', 'build.gradle');
if (fs.existsSync(buildGradlePath) && process.env.GITHUB_RUN_NUMBER) {
  const runNum = parseInt(process.env.GITHUB_RUN_NUMBER, 10) || 1;
  let gradle = fs.readFileSync(buildGradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${runNum}`);
  gradle = gradle.replace(/versionName\s+"[^"]+"/, `versionName "1.0.${runNum}"`);
  fs.writeFileSync(buildGradlePath, gradle, 'utf8');
  console.log(`Updated Android version to 1.0.${runNum} (versionCode ${runNum}).`);
}
