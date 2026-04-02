const fs = require('fs');
const css = `

/* 🎨 Visualizer */
.winamp-window__visualizer,
.winamp-panel__visualizer {
    width: 60px;
    height: 60px;
    background-color: #000;
    margin: 5px auto;
    border: 2px inset #555;
    border-radius: 4px;
    background-size: cover;
    background-position: center;
}

@keyframes vizFadeXP {
    0%   { background-image: url('../img/vis1.png'); }
    33%  { background-image: url('../img/vis2.png'); }
    66%  { background-image: url('../img/vis3.png'); }
    100% { background-image: url('../img/vis1.png'); }
}

.visualizer-active {
    animation: vizFadeXP 4s ease-in-out infinite alternate;
}
`;
fs.appendFileSync('d:\\Desktop\\Urban DNA\\assets\\css\\blocks\\winamp.css', css);
console.log('CSS appended');
