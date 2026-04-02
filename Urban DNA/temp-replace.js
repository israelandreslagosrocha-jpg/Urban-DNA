const fs = require('fs');

let html = fs.readFileSync('d:\\Desktop\\Urban DNA\\index.html', 'utf8');

const t1 = '<div class="winamp-window__track" id="winamp-track-title">Cargando...</div>';
const r1 = '<div class="winamp-window__visualizer" id="winamp-visualizer"></div>\n            ' + t1;
html = html.replace(t1, r1);

const t2 = '<div class="winamp-panel__track" id="winamp-track-title-panel">Cargando...</div>';
const r2 = '<div class="winamp-panel__visualizer" id="winamp-visualizer-panel"></div>\n                        ' + t2;
html = html.replace(t2, r2);

fs.writeFileSync('d:\\Desktop\\Urban DNA\\index.html', html);
console.log('done replacing');
