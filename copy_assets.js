const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\sagar\\.gemini\\antigravity-ide\\brain\\fdb33245-78be-4865-8e5d-668482e56ad1';
const destDir = path.join(__dirname, 'public', 'images');

const filesToCopy = [
  { src: 'media__1784290752546.png', dest: 'aitechies.png' },
  { src: 'media__1784290752601.png', dest: 'portfolio.png' },
  { src: 'media__1784290752625.png', dest: 'jarvis.png' },
  { src: 'media__1784290752658.png', dest: 'bhagavadgita.png' },
  { src: 'media__1784290752700.png', dest: 'touchdesigner.png' }
];

console.log('Copying project assets...');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

filesToCopy.forEach(file => {
  const srcPath = path.join(srcDir, file.src);
  const destPath = path.join(destDir, file.dest);

  if (fs.existsSync(srcPath)) {
    try {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Successfully copied ${file.src} -> ${file.dest}`);
    } catch (err) {
      console.error(`Error copying ${file.src}:`, err.message);
    }
  } else {
    console.warn(`Source file not found: ${srcPath}`);
  }
});

console.log('Done!');
