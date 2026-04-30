import fs from 'fs';

const htmlPath = 'index.html';
if (fs.existsSync(htmlPath)) {
  let content = fs.readFileSync(htmlPath, 'utf-8');
  content = content.replace('<script type="module" crossorigin>', '<script>');
  fs.writeFileSync(htmlPath, content, 'utf-8');
  console.log('Fixed index.html script tag for embedding.');
}
