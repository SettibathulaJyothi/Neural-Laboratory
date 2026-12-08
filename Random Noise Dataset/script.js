
const noiseCanvas = document.getElementById("noiseCanvas");
const noiseCtx = noiseCanvas.getContext("2d");

const outputCanvas = document.getElementById("outputCanvas");
const outputCtx = outputCanvas.getContext("2d");

const intensity = document.getElementById("intensity");
const intensityValue = document.getElementById("intensityValue");

const noiseBtn = document.getElementById("noiseBtn");
const generateBtn = document.getElementById("generateBtn");
const moreBtn = document.getElementById("moreBtn");

const modelStatus = document.getElementById("modelStatus");
const modelMessage = document.getElementById("modelMessage");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const outputPlaceholder = document.getElementById("outputPlaceholder");
const gallery = document.getElementById("gallery");

const sampleNumber = document.getElementById("sampleNumber");
const sampleType = document.getElementById("sampleType");

const flow1 = document.getElementById("flow1");
const flow2 = document.getElementById("flow2");
const flow3 = document.getElementById("flow3");

let currentSeed = Math.floor(Math.random() * 1000000);
let sampleCount = 0;
let samples = [];
let isProcessing = false;

// ----------------------------------
// SEEDED RANDOM NUMBER GENERATOR
// ----------------------------------

function createRandom(seed) {
    let value = seed >>> 0;

    return function () {
        value = (value * 1664525 + 1013904223) >>> 0;
        return value / 4294967296;
    };
}

// ----------------------------------
// RANDOM NOISE GENERATOR
// ----------------------------------

function drawNoise() {

    const width = 200;
    const height = 130;

    const imageData = noiseCtx.createImageData(width, height);

    const random = createRandom(currentSeed);
    const amount = Number(intensity.value) / 100;

    for (let i = 0; i < imageData.data.length; i += 4) {

        let value = random() * 255;

        // Control the contrast of random noise
        value = 128 + (value - 128) * amount * 2;

        value = Math.max(0, Math.min(255, value));

        imageData.data[i] = value;
        imageData.data[i + 1] = value;
        imageData.data[i + 2] = value;
        imageData.data[i + 3] = 255;
    }

    noiseCtx.putImageData(imageData, 0, 0);
}

function createNewNoise() {

    if (isProcessing) return;

    currentSeed = Math.floor(Math.random() * 1000000);

    drawNoise();

    setActiveFlow(1);

    document.querySelector(".noise-status").textContent = "UPDATED";

    document.getElementById("experimentResult").textContent =
        "New random noise has been created. Notice how the pixel arrangement changes every time!";
}

// ----------------------------------
// FLOW INDICATOR
// ----------------------------------

function setActiveFlow(step) {

    [flow1, flow2, flow3].forEach((element, index) => {
        element.classList.toggle("active", index < step);
    });
}

// ----------------------------------
// CITY IMAGE GENERATOR
// ----------------------------------

function drawCity(canvas, seed) {

    const ctx = canvas.getContext("2d");

    const w = canvas.width;
    const h = canvas.height;

    const random = createRandom(seed);

    function rand(min, max) {
        return min + random() * (max - min);
    }

    // SKY
    const sky = ctx.createLinearGradient(0, 0, 0, h);

    sky.addColorStop(0, "#172d49");
    sky.addColorStop(0.55, "#687e91");
    sky.addColorStop(1, "#b7c7d1");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // CLOUDS / ATMOSPHERE
    for (let i = 0; i < 20; i++) {

        const x = rand(0, w);
        const y = rand(25, h * 0.48);

        ctx.fillStyle = `rgba(210,225,235,${rand(0.015, 0.08)})`;

        ctx.beginPath();
        ctx.ellipse(x, y, rand(15, 60), rand(3, 12), 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // BUILDINGS
    const buildingColors = [
        "#263b4e",
        "#354b5b",
        "#465765",
        "#263b48",
        "#526372"
    ];

    // Left buildings
    let leftX = 0;

    while (leftX < w * 0.34) {

        const bw = rand(35, 85);
        const bh = rand(h * 0.28, h * 0.75);

        const top = h * 0.49 - bh;

        ctx.fillStyle = buildingColors[Math.floor(rand(0, buildingColors.length))];

        ctx.fillRect(leftX, top, bw, bh);

        // Windows
        for (let x = leftX + 7; x < leftX + bw - 4; x += 12) {
            for (let y = top + 10; y < h * 0.51; y += 17) {

                ctx.fillStyle = random() > 0.5
                    ? "#9bc3c8"
                    : "#dfbd82";

                ctx.globalAlpha = rand(0.25, 0.85);
                ctx.fillRect(x, y, 5, 9);
            }
        }

        ctx.globalAlpha = 1;
        leftX += bw * 0.8;
    }

    // Right buildings
    let rightX = w;

    while (rightX > w * 0.66) {

        const bw = rand(35, 85);
        const bh = rand(h * 0.30, h * 0.8);

        const x = rightX - bw;
        const top = h * 0.49 - bh;

        ctx.fillStyle = buildingColors[Math.floor(rand(0, buildingColors.length))];

        ctx.fillRect(x, top, bw, bh);

        for (let wx = x + 7; wx < rightX - 4; wx += 12) {
            for (let wy = top + 10; wy < h * 0.51; wy += 17) {

                ctx.fillStyle = random() > 0.5
                    ? "#a7cbd0"
                    : "#e8c58c";

                ctx.globalAlpha = rand(0.3, 0.9);
                ctx.fillRect(wx, wy, 5, 9);
            }
        }

        ctx.globalAlpha = 1;
        rightX -= bw * 0.8;
    }

    // DISTANT BUILDINGS
    ctx.fillStyle = "#526779";
    ctx.fillRect(w * 0.36, h * 0.29, w * 0.28, h * 0.23);

    // ROAD
    ctx.fillStyle = "#596c78";

    ctx.beginPath();
    ctx.moveTo(w * 0.37, h * 0.49);
    ctx.lineTo(w * 0.63, h * 0.49);
    ctx.lineTo(w * 0.98, h);
    ctx.lineTo(w * 0.02, h);
    ctx.closePath();
    ctx.fill();

    // ROAD EDGES
    ctx.strokeStyle = "#c5d3d7";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(w * 0.37, h * 0.49);
    ctx.lineTo(w * 0.02, h);
    ctx.moveTo(w * 0.63, h * 0.49);
    ctx.lineTo(w * 0.98, h);
    ctx.stroke();

    // ROAD MARKINGS
    ctx.fillStyle = "#e4e8e4";

    for (let i = 0; i < 7; i++) {

        const y = h * (0.53 + i * 0.075);
        const size = 2 + i * 1.5;

        ctx.fillRect(
            w / 2 - size / 2,
            y,
            size,
            size * 2.5
        );
    }

    // TREES / STREET LIGHTS
    for (let side of [-1, 1]) {

        for (let i = 0; i < 5; i++) {

            const y = h * (0.53 + i * 0.08);
            const x = w / 2 + side * (w * (0.17 + i * 0.10));

            // Tree trunk
            ctx.fillStyle = "#34474b";
            ctx.fillRect(x - 2, y, 4, 25 + i * 3);

            // Tree branches
            ctx.fillStyle = "#607a78";

            for (let j = 0; j < 3; j++) {
                ctx.beginPath();
                ctx.arc(
                    x + rand(-7, 7),
                    y + j * 9,
                    7 + i * 1.5,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }
    }

    // SNOW / RAIN-LIKE PARTICLES
    for (let i = 0; i < 650; i++) {

        const x = random() * w;
        const y = random() * h;
        const size = rand(0.5, 2.4);

        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = rand(0.15, 0.8);

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;

    // ATMOSPHERIC LIGHT
    const glow = ctx.createRadialGradient(
        w / 2, h * 0.55, 2,
        w / 2, h * 0.55, w * 0.42
    );

    glow.addColorStop(0, "rgba(255,255,255,0.18)");
    glow.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Slight dark cinematic overlay
    ctx.fillStyle = "rgba(10,25,40,0.10)";
    ctx.fillRect(0, 0, w, h);
}

// ----------------------------------
// IMAGE GENERATION PROCESS
// ----------------------------------

async function generateImage() {

    if (isProcessing) return;

    isProcessing = true;

    generateBtn.disabled = true;
    moreBtn.disabled = true;

    document.querySelector(".model-panel").classList.add("processing");

    modelStatus.textContent = "PROCESSING";
    modelMessage.textContent = "Analyzing input noise...";
    progressBar.style.width = "0%";
    progressText.textContent = "0% COMPLETE";

    setActiveFlow(2);

    const generationSeed = currentSeed + sampleCount * 7919;

    // Create image in an offscreen canvas
    const generatedCanvas = document.createElement("canvas");
    generatedCanvas.width = 600;
    generatedCanvas.height = 390;

    // Generate structured scene using seed
    drawCity(generatedCanvas, generationSeed);

    const stages = [
        [20, "Reading random input values..."],
        [40, "Exploring visual patterns..."],
        [60, "Building structured features..."],
        [80, "Creating visual composition..."],
        [100, "Image sample created!"]
    ];

    for (const [percent, message] of stages) {

        await new Promise(resolve => setTimeout(resolve, 350));

        progressBar.style.width = percent + "%";
        progressText.textContent = percent + "% COMPLETE";
        modelMessage.textContent = message;
    }

    // Display generated image
    outputCtx.clearRect(0, 0, 600, 390);
    outputCtx.drawImage(generatedCanvas, 0, 0);

    outputPlaceholder.style.display = "none";

    sampleCount++;

    sampleNumber.textContent =
        "SAMPLE #" + String(sampleCount).padStart(2, "0");

    sampleType.textContent = "CONCEPTUAL CITY SCENE";

    samples.push({
        seed: generationSeed,
        number: sampleCount
    });

    // Add gallery thumbnail
    addGallerySample(generatedCanvas, generationSeed);

    setActiveFlow(3);

    modelStatus.textContent = "COMPLETE";
    modelMessage.textContent = "A structured visual sample is ready!";

    document.querySelector(".noise-status").textContent = "INPUT READY";

    document.querySelector(".output-status").textContent = "GENERATED";

    document.querySelector(".model-panel").classList.remove("processing");

    generateBtn.disabled = false;
    moreBtn.disabled = false;

    isProcessing = false;

    if (sampleCount === 1) {
        document.getElementById("experimentResult").textContent =
            "Great! You have created your first visual sample. Generate another noise pattern and compare the new result.";
    }
}

// ----------------------------------
// GALLERY
// ----------------------------------

function addGallerySample(sourceCanvas, seed) {

    const item = document.createElement("div");
    item.className = "gallery-item selected";

    const thumbnail = document.createElement("canvas");
    thumbnail.width = 180;
    thumbnail.height = 115;

    thumbnail.getContext("2d").drawImage(
        sourceCanvas, 0, 0, 180, 115
    );

    item.appendChild(thumbnail);

    item.addEventListener("click", () => {

        if (isProcessing) return;

        document.querySelectorAll(".gallery-item").forEach(el => {
            el.classList.remove("selected");
        });

        item.classList.add("selected");

        outputCtx.clearRect(0, 0, 600, 390);

        drawCity(outputCanvas, seed);

        sampleNumber.textContent =
            "SAMPLE #" + String(samples.find(s => s.seed === seed).number)
                .padStart(2, "0");

        sampleType.textContent = "SELECTED SAMPLE";
    });

    // Remove empty placeholders on first generated image
    if (sampleCount === 1) {
        gallery.innerHTML = "";
    }

    gallery.querySelectorAll(".gallery-item").forEach(el => {
        el.classList.remove("selected");
    });

    gallery.appendChild(item);

    // Keep latest three samples
    while (gallery.children.length > 3) {
        gallery.removeChild(gallery.firstElementChild);
    }
}

// ----------------------------------
// BUTTON EVENTS
// ----------------------------------

noiseBtn.addEventListener("click", createNewNoise);

generateBtn.addEventListener("click", generateImage);

moreBtn.addEventListener("click", generateImage);

intensity.addEventListener("input", () => {

    intensityValue.textContent = intensity.value + "%";

    drawNoise();
});

// ----------------------------------
// STUDENT EXPERIMENT
// ----------------------------------

const experimentNoise = document.getElementById("experimentNoise");

const experimentGenerate = document.getElementById("experimentGenerate");

const experimentReset = document.getElementById("experimentReset");

const experimentResult = document.getElementById("experimentResult");

experimentNoise.addEventListener("click", () => {

    createNewNoise();

    experimentResult.textContent =
        "New random pixel values have been generated. The pattern is unpredictable and does not contain a recognizable scene.";
});

experimentGenerate.addEventListener("click", async () => {

    if (isProcessing) return;

    await generateImage();

    experimentResult.textContent =
        "Compare your new sample with the previous one. Changing the random seed changes the visual composition in this demonstration.";
});

experimentReset.addEventListener("click", () => {

    if (isProcessing) return;

    currentSeed = Math.floor(Math.random() * 1000000);

    sampleCount = 0;
    samples = [];

    gallery.innerHTML = `
        <div class="empty-sample">Sample 01</div>
        <div class="empty-sample">Sample 02</div>
        <div class="empty-sample">Sample 03</div>
    `;

    outputCtx.clearRect(0, 0, 600, 390);

    outputPlaceholder.style.display = "flex";

    sampleNumber.textContent = "SAMPLE #00";
    sampleType.textContent = "AWAITING GENERATION";

    modelStatus.textContent = "IDLE";
    modelMessage.textContent = "Waiting for input...";

    progressBar.style.width = "0%";
    progressText.textContent = "0% COMPLETE";

    generateBtn.disabled = false;
    moreBtn.disabled = true;

    document.querySelector(".noise-status").textContent = "RANDOM";

    document.querySelector(".output-status").textContent = "OUTPUT";

    document.getElementById("intensity").value = 100;
    intensityValue.textContent = "100%";

    setActiveFlow(1);
    drawNoise();

    experimentResult.textContent =
        "Experiment reset! Generate a new random noise pattern to start again.";
});

// ----------------------------------
// QUIZ
// ----------------------------------

const quizOptions = document.querySelectorAll("#quizOptions button");

const quizFeedback = document.getElementById("quizFeedback");

quizOptions.forEach(button => {

    button.addEventListener("click", () => {

        quizOptions.forEach(option => {
            option.classList.remove("correct-answer", "wrong-answer");
        });

        if (button.dataset.answer === "correct") {

            button.classList.add("correct-answer");

            quizFeedback.textContent =
                "✓ Correct! Random noise contains randomly distributed data values.";

            quizFeedback.style.color = "#159b79";

        } else {

            button.classList.add("wrong-answer");

            quizFeedback.textContent =
                "✗ Not quite! Think about the meaning of the word random.";

            quizFeedback.style.color = "#d85c50";
        }
    });
});

// ----------------------------------
// INITIALIZE
// ----------------------------------

drawNoise();

setActiveFlow(1);

