// =====================
// 🎵 AUDIO REACTIVE BACKGROUND
// =====================

let audioContext, analyser, dataArray;
let audioInitialized = false;
let analysisStarted = false;

function initAudioAnalyser() {
    if (audioInitialized) return;
    const audioPlayer = document.getElementById("audio-player");
    if (!audioPlayer) return;

    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;

        const source = audioContext.createMediaElementSource(audioPlayer);
        source.connect(analyser);
        analyser.connect(audioContext.destination);

        dataArray = new Uint8Array(analyser.frequencyBinCount);
        audioInitialized = true;

        console.log('Audio analyser inicializado');

        if (!analysisStarted) {
            analysisStarted = true;
            analyzeAudio();
        }
    } catch (e) {
        console.log('Audio analyser no disponible:', e);
    }
}

function analyzeAudio() {
    requestAnimationFrame(analyzeAudio);

    const audioPlayer = document.getElementById("audio-player");
    const audioGlow = document.getElementById("audio-glow");
    if (!analyser || !audioPlayer || !audioInitialized) return;

    if (audioPlayer.paused) {
        if (audioGlow) audioGlow.classList.remove('is-active');
        return;
    }

    try {
        analyser.getByteFrequencyData(dataArray);
    } catch (e) {
        return;
    }

    let sum = 0, bassSum = 0, midSum = 0;
    const len = dataArray.length;
    for (let i = 0; i < len; i++) {
        sum += dataArray[i];
        if (i < len * 0.2) bassSum += dataArray[i];
        else if (i < len * 0.5) midSum += dataArray[i];
    }

    const average = sum / len;
    const bass = bassSum / (len * 0.2);
    const mid = midSum / (len * 0.3);

    if (audioGlow) {
        const threshold = 10;
        if (average > threshold || bass > 20) {
            audioGlow.classList.add('is-active');
            const intensity = Math.min(Math.max(average / 100, 0.3), 0.55);
            audioGlow.style.opacity = intensity;

            const x = 30 + (bass / 255) * 40;
            const y = 30 + (mid / 255) * 40;

            audioGlow.style.background = `radial-gradient(ellipse at ${x}% ${y}%, 
                rgba(47, 157, 220, ${0.12 + bass / 400}) 0%,
                rgba(0, 200, 255, ${0.08 + mid / 500}) 30%,
                rgba(136, 216, 176, ${0.04 + average / 800}) 50%,
                transparent 70%)`;
        } else {
            audioGlow.classList.remove('is-active');
        }
    }
}

// 🔊 Iniciar el analizador con interacción del usuario o reproducción
window.addEventListener("click", () => {
    initAudioAnalyser();
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }
    const audioPlayer = document.getElementById("audio-player");
    if (audioPlayer && audioPlayer.paused) {
        audioPlayer.play().catch(e => console.log('Esperando interacción...', e));
    }
}, { once: true });
