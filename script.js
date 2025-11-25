const video = document.getElementById("webcam-video");
const canvas = document.getElementById("webcam-canvas");
const context = canvas.getContext("2d");

let model;

async function startWebcam()
{
    const stream = await navigator.mediaDevices.getUserMedia({video: true});

    video.srcObject = stream;
    await video.play();

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
}

async function loadModel()
{
    model = await cocoSsd.load();
}

async function detectFrame()
{
    const predictions = await model.detect(video);

    context.clearRect(0, 0, canvas.clientWidth, canvas.height);

    predictions.forEach(prediction => {
        const [x, y, width, height] = prediction.bbox;

        context.strokeStyle = "red";
        context.lineWidth = 2;
        context.strokeRect(x, y, width, height);

        context.font = "16px arial";
        context.fillStyle = "red";
        context.fillText(prediction.class, x, y - 5);
    });

    requestAnimationFrame(detectFrame);
}

async function main()
{
    await startWebcam();
    await loadModel();
    detectFrame();
}

main();