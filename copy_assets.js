🌐 My personal portfolio showcasing my projects, skills, certifications, hackathons, and experience in Quantum Computing, AI, IoT, and Web Development.import fs from 'fs';
import path from 'path';

const srcDir = 'C:\\Users\\SvS manikanta Raju\\.gemini\\antigravity\\brain\\84114407-acb6-45e7-94ab-7ccf45714467';
const targetDir = path.resolve('public/assets');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const filesToCopy = [
  { src: path.join(srcDir, '.user_uploaded', 'media__1785820533916.jpg'), dest: 'profile_original.jpg' },
  { src: path.join(srcDir, 'profile_ui_styled_1785820950921.jpg'), dest: 'profile_ui_styled.jpg' },
  { src: path.join(srcDir, 'quantum_visualizer_preview_1785820968266.jpg'), dest: 'quantum_visualizer.jpg' },
  { src: path.join(srcDir, 'smart_stick_preview_1785820986704.jpg'), dest: 'smart_stick.jpg' },
  { src: path.join(srcDir, 'solar_qa_preview_1785821004692.jpg'), dest: 'solar_qa.jpg' }
];

filesToCopy.forEach(item => {
  if (fs.existsSync(item.src)) {
    fs.copyFileSync(item.src, path.join(targetDir, item.dest));
    console.log(`Copied ${item.src} -> ${path.join(targetDir, item.dest)}`);
  } else {
    console.warn(`File not found: ${item.src}`);
  }
});
