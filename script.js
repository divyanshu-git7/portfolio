function scrollToProjects() {
    window.location.href = "projects.html";
}

// Gesture System
const video = document.getElementById("video");
const cursor = document.getElementById("virtual-cursor");

if(video && cursor){

const hands = new Hands({
    locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
    }
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults(results => {
    if (results.multiHandLandmarks?.length > 0) {
        const landmarks = results.multiHandLandmarks[0];

        const indexFinger = landmarks[8];
        const thumb = landmarks[4];

        const x = window.innerWidth * (1 - indexFinger.x);
        const y = window.innerHeight * indexFinger.y;

        cursor.style.left = x + "px";
        cursor.style.top = y + "px";

        const distance = Math.sqrt(
            Math.pow(indexFinger.x - thumb.x, 2) +
            Math.pow(indexFinger.y - thumb.y, 2)
        );

        if (distance < 0.05) {
            const element = document.elementFromPoint(x, y);
            if (element) element.click();
        }
    }
});

const camera = new Camera(video, {
    onFrame: async () => {
        await hands.send({ image: video });
    },
    width: 640,
    height: 480
});

camera.start();
}