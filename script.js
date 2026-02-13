(function() {
    const audio = document.getElementById('myAudio');
    const video = document.getElementById('myVideo');
    document.getElementById('playAudio').addEventListener('click', () => audio.play());
    document.getElementById('pauseAudio').addEventListener('click', () => audio.pause());
    document.getElementById('stopAudio').addEventListener('click', () => {
        audio.pause();
        audio.currentTime = 0;
    });
    const audioVolume = document.getElementById('audioVolume');
    const audioVolumeSpan = document.getElementById('audioVolumeValue');
    audioVolume.addEventListener('input', (e) => {
        audio.volume = e.target.value;
        audioVolumeSpan.innerText = Math.round(e.target.value * 100) + '%';
    });
    document.getElementById('playVideo').addEventListener('click', () => video.play());
    document.getElementById('pauseVideo').addEventListener('click', () => video.pause());
    document.getElementById('stopVideo').addEventListener('click', () => {
        video.pause();
        video.currentTime = 0;
    });
    const videoVolume = document.getElementById('videoVolume');
    const videoVolumeSpan = document.getElementById('videoVolumeValue');
    videoVolume.addEventListener('input', (e) => {
        video.volume = e.target.value;
        videoVolumeSpan.innerText = Math.round(e.target.value * 100) + '%';
    });
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');

    let x = 100, y = 100;           
    let dx = 2, dy = 1.5;          
    const radius = 20;
    let animationId = null;
    const speedXInput = document.getElementById('speedX');
    const speedYInput = document.getElementById('speedY');
    const speedInfo = document.getElementById('speedInfo');
    function updateSpeedFromInputs() {
        dx = parseFloat(speedXInput.value);
        dy = parseFloat(speedYInput.value);
        speedInfo.innerText = `(${dx.toFixed(1)}, ${dy.toFixed(1)})`;
    }
    speedXInput.addEventListener('input', updateSpeedFromInputs);
    speedYInput.addEventListener('input', updateSpeedFromInputs);
    function drawBall() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = '#0078d7';
        ctx.shadowColor = '#333';
        ctx.shadowBlur = 5;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.strokeStyle = '#aaa';
        ctx.lineWidth = 2;
        ctx.moveTo(0, canvas.height-30);
        ctx.lineTo(canvas.width, canvas.height-30);
        ctx.stroke();
    }
    function animate() {
        drawBall();
        if (x + radius > canvas.width || x - radius < 0) dx = -dx;
        if (y + radius > canvas.height || y - radius < 0) dy = -dy;
        x += dx;
        y += dy;
        animationId = requestAnimationFrame(animate);
    }
    document.getElementById('startAnimation').addEventListener('click', () => {
        if (animationId) cancelAnimationFrame(animationId);
        if (x > canvas.width + 100 || x < -100) x = 100;
        if (y > canvas.height + 100 || y < -100) y = 100;
        animate();
    });
    document.getElementById('stopAnimation').addEventListener('click', () => {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        drawBall();
    });
    drawBall();
    updateSpeedFromInputs();
    const imageUpload = document.getElementById('imageUpload');
    const originalImg = document.getElementById('originalImage');
    const imageCanvas = document.getElementById('imageCanvas');
    const imgCtx = imageCanvas.getContext('2d');
    let loadedImage = new Image();
    loadedImage.src = originalImg.src;
    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                originalImg.src = ev.target.result;
                loadedImage.onload = function() {
                    imageCanvas.width = loadedImage.width;
                    imageCanvas.height = loadedImage.height;
                    imgCtx.drawImage(loadedImage, 0, 0, imageCanvas.width, imageCanvas.height);
                };
                loadedImage.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    originalImg.onload = function() {
        if (!imageUpload.files.length) {
            loadedImage = new Image();
            loadedImage.src = originalImg.src;
            loadedImage.onload = () => {
                imageCanvas.width = loadedImage.width;
                imageCanvas.height = loadedImage.height;
                imgCtx.drawImage(loadedImage, 0, 0);
            };
        }
    };
    function applyFilterToCanvas(filterString) {
        imgCtx.filter = filterString;
        imgCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        imgCtx.drawImage(loadedImage, 0, 0, imageCanvas.width, imageCanvas.height);
    }
    document.getElementById('applyFilters').addEventListener('click', () => {
        if (!loadedImage) return;
        document.getElementById('brightness').value = 100;
        document.getElementById('contrast').value = 100;
        document.getElementById('saturate').value = 100;
        imgCtx.filter = 'blur(2px) sepia(0.8)';
        imgCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        imgCtx.drawImage(loadedImage, 0, 0, imageCanvas.width, imageCanvas.height);
    });
    document.getElementById('resizeImage').addEventListener('click', () => {
        if (!loadedImage) return;
        const newWidth = 200;
        const scale = newWidth / loadedImage.width;
        const newHeight = loadedImage.height * scale;
        imageCanvas.width = newWidth;
        imageCanvas.height = newHeight;
        imgCtx.filter = 'none';
        imgCtx.drawImage(loadedImage, 0, 0, newWidth, newHeight);
    });
    document.getElementById('cropImage').addEventListener('click', () => {
        if (!loadedImage) return;
        const size = 150;
        const sx = (loadedImage.width - size) / 2;
        const sy = (loadedImage.height - size) / 2;
        imageCanvas.width = size;
        imageCanvas.height = size;
        imgCtx.filter = 'none';
        imgCtx.drawImage(loadedImage, sx, sy, size, size, 0, 0, size, size);
    });
    const brightnessInput = document.getElementById('brightness');
    const contrastInput = document.getElementById('contrast');
    const saturateInput = document.getElementById('saturate');
    const brightnessVal = document.getElementById('brightnessVal');
    const contrastVal = document.getElementById('contrastVal');
    const saturateVal = document.getElementById('saturateVal');
    brightnessInput.addEventListener('input', () => brightnessVal.innerText = brightnessInput.value + '%');
    contrastInput.addEventListener('input', () => contrastVal.innerText = contrastInput.value + '%');
    saturateInput.addEventListener('input', () => saturateVal.innerText = saturateInput.value + '%');
    document.getElementById('updateLiveFilters').addEventListener('click', () => {
        if (!loadedImage) return;
        const bright = brightnessInput.value / 100;
        const contrast = contrastInput.value / 100;
        const saturate = saturateInput.value / 100;
        imgCtx.filter = `brightness(${bright}) contrast(${contrast}) saturate(${saturate})`;
        imgCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        imgCtx.drawImage(loadedImage, 0, 0, imageCanvas.width, imageCanvas.height);
    });
    document.getElementById('saveImage').addEventListener('click', () => {
        const dataURL = imageCanvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'canvas-image.png';
        link.href = dataURL;
        link.click();
    });
    if (originalImg.complete) {
        loadedImage.src = originalImg.src;
        loadedImage.onload = () => {
            imageCanvas.width = loadedImage.width;
            imageCanvas.height = loadedImage.height;
            imgCtx.drawImage(loadedImage, 0, 0);
        };
    } else {
        originalImg.onload = () => {
            loadedImage.src = originalImg.src;
            loadedImage.onload = () => {
                imageCanvas.width = loadedImage.width;
                imageCanvas.height = loadedImage.height;
                imgCtx.drawImage(loadedImage, 0, 0);
            };
        };
    }
})();