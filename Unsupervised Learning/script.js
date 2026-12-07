
const sampleImages = [
    "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600",
    "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600",
    "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600",
    "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600",
    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600",
    "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=600"
];

const imageGrid = document.getElementById("imageGrid");
const imageUpload = document.getElementById("imageUpload");
const imageCount = document.getElementById("imageCount");
const trainBtn = document.getElementById("trainBtn");
const clusterCount = document.getElementById("clusterCount");
const groupsGrid = document.getElementById("groupsGrid");
const discoveryMessage = document.getElementById("discoveryMessage");
const similarCard = document.getElementById("similarCard");
const trainingHint = document.getElementById("trainingHint");

let dataset = [];
let isTraining = false;

const colors = [
    "#48a8ff",
    "#a78bfa",
    "#42d9a0",
    "#ffb454"
];

// Load sample images
function loadSamples() {
    dataset = sampleImages.map((url, index) => ({
        id: index + 1,
        url,
        name: `Image ${index + 1}`,
        feature: null,
        cluster: null,
        isUploaded: false
    }));

    renderDataset();
}

function renderDataset() {
    imageGrid.innerHTML = "";

    dataset.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "image-card";

        const img = document.createElement("img");
        img.src = item.url;
        img.alt = "Unlabelled dataset image";
        img.crossOrigin = "anonymous";
        img.loading = "lazy";

        img.onerror = () => {
            card.innerHTML = `
                <div class="similar-placeholder">
                    Image unavailable. Upload another image to continue.
                </div>
            `;
        };

        const number = document.createElement("span");
        number.className = "image-number";
        number.textContent = `DATA ${index + 1}`;

        const label = document.createElement("span");
        label.className = "unlabelled";
        label.textContent = "UNLABELLED";

        card.append(img, number, label);
        imageGrid.appendChild(card);
    });

    imageCount.textContent = `${dataset.length} IMAGES`;
}

// Extract visual features from image pixels
function extractFeatures(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";

        img.onload = () => {
            try {
                const canvas = document.createElement("canvas");
                const ctx = canvas.getContext("2d", {
                    willReadFrequently: true
                });

                canvas.width = 40;
                canvas.height = 40;

                ctx.drawImage(img, 0, 0, 40, 40);

                const pixels = ctx.getImageData(
                    0, 0, 40, 40
                ).data;

                let r = 0, g = 0, b = 0;
                let brightness = 0;
                let greenRatio = 0;
                let blueRatio = 0;

                const total = pixels.length / 4;

                for (let i = 0; i < pixels.length; i += 4) {
                    const red = pixels[i];
                    const green = pixels[i + 1];
                    const blue = pixels[i + 2];

                    r += red;
                    g += green;
                    b += blue;

                    brightness +=
                        (red + green + blue) / 3;

                    if (green > red * 1.15 &&
                        green > blue * 0.85) {
                        greenRatio++;
                    }

                    if (blue > red * 1.1 &&
                        blue > green * 1.05) {
                        blueRatio++;
                    }
                }

                resolve([
                    r / total / 255,
                    g / total / 255,
                    b / total / 255,
                    brightness / total / 255,
                    greenRatio / total,
                    blueRatio / total
                ]);

            } catch (error) {
                reject(error);
            }
        };

        img.onerror = () => {
            reject(new Error("Image could not be loaded."));
        };

        img.src = url;
    });
}

// Calculate distance between two feature vectors
function distance(a, b) {
    let total = 0;

    for (let i = 0; i < a.length; i++) {
        total += (a[i] - b[i]) ** 2;
    }

    return Math.sqrt(total);
}

// Select initial cluster centers
function initializeCenters(features, k) {
    const centers = [features[0]];

    while (centers.length < k) {
        let farthest = null;
        let maxDistance = -1;

        features.forEach(feature => {
            const nearest = Math.min(
                ...centers.map(center =>
                    distance(feature, center)
                )
            );

            if (nearest > maxDistance) {
                maxDistance = nearest;
                farthest = feature;
            }
        });

        centers.push(farthest);
    }

    return centers.map(center => [...center]);
}

// K-means clustering
function runKMeans(features, k) {
    let centers = initializeCenters(features, k);
    let assignments = new Array(features.length).fill(0);

    for (let iteration = 0; iteration < 30; iteration++) {

        // Assign images to the nearest center
        assignments = features.map(feature => {
            let bestCluster = 0;
            let minimumDistance = Infinity;

            centers.forEach((center, index) => {
                const d = distance(feature, center);

                if (d < minimumDistance) {
                    minimumDistance = d;
                    bestCluster = index;
                }
            });

            return bestCluster;
        });

        // Recalculate cluster centers
        const newCenters = [];

        for (let cluster = 0; cluster < k; cluster++) {
            const members = features.filter(
                (feature, index) =>
                    assignments[index] === cluster
            );

            if (members.length === 0) {
                newCenters.push([...centers[cluster]]);
                continue;
            }

            const mean = features[0].map((_, featureIndex) => {
                return members.reduce(
                    (sum, member) =>
                        sum + member[featureIndex], 0
                ) / members.length;
            });

            newCenters.push(mean);
        }

        centers = newCenters;
    }

    return { assignments, centers };
}

// Train the model
async function trainModel() {
    if (isTraining) return;

    if (dataset.length < 2) {
        alert("Please add at least two images.");
        return;
    }

    const k = Number(clusterCount.value);

    if (k > dataset.length) {
        alert("Number of groups cannot exceed the image count.");
        return;
    }

    isTraining = true;
    trainBtn.disabled = true;
    trainBtn.textContent = "⏳ Analysing Images...";

    groupsGrid.innerHTML = "";
    similarCard.innerHTML = `
        <div class="similar-placeholder">
            Analysing visual patterns...
        </div>
    `;

    discoveryMessage.innerHTML = `
        <span>🔍</span>
        <div>
            <strong>Machine is discovering patterns...</strong>
            <p>Extracting image features and comparing similarities.</p>
        </div>
    `;

    trainingHint.textContent =
        "Analysing pixel colours, brightness and visual similarities...";

    try {
        // Extract image features
        const features = [];

        for (const item of dataset) {
            item.feature = await extractFeatures(item.url);
            features.push(item.feature);
        }

        // Apply K-means
        const result = runKMeans(features, k);

        dataset.forEach((item, index) => {
            item.cluster = result.assignments[index];
        });

        // Show results
        displayGroups(k, result.centers);

        discoveryMessage.innerHTML = `
            <span>✨</span>
            <div>
                <strong>Hidden patterns discovered!</strong>
                <p>
                    The machine grouped ${dataset.length} images
                    into ${k} clusters using visual similarities.
                    No image labels were provided.
                </p>
            </div>
        `;

        displaySimilarExample(result.centers);

        trainingHint.textContent =
            "Experiment complete! Change the number of groups and train again.";

    } catch (error) {
        console.error(error);

        discoveryMessage.innerHTML = `
            <span>⚠️</span>
            <div>
                <strong>Image analysis could not be completed.</strong>
                <p>
                    Check your internet connection or use local images
                    that your browser can read.
                </p>
            </div>
        `;

        trainingHint.textContent =
            "Try again with images that can be loaded and analysed.";

    } finally {
        isTraining = false;
        trainBtn.disabled = false;
        trainBtn.innerHTML =
            "<span>🧠</span> Train Model & Discover Patterns";
    }
}

// Display discovered clusters
function displayGroups(k, centers) {
    groupsGrid.innerHTML = "";

    for (let cluster = 0; cluster < k; cluster++) {
        const members = dataset.filter(
            item => item.cluster === cluster
        );

        const card = document.createElement("div");
        card.className = "group-card";
        card.style.borderTop =
            `3px solid ${colors[cluster]}`;

        const title = document.createElement("div");
        title.className = "group-title";

        title.innerHTML = `
            <strong>Pattern ${cluster + 1}</strong>
            <span>${members.length} Images</span>
        `;

        const images = document.createElement("div");
        images.className = "group-images";

        members.forEach(item => {
            const img = document.createElement("img");
            img.src = item.url;
            img.alt = "Image grouped by visual similarity";
            img.title = "Unlabelled image";
            images.appendChild(img);
        });

        const description = document.createElement("p");
        description.className = "group-description";

        description.textContent =
            members.length > 0
                ? "These images have been grouped together because their extracted visual features are similar."
                : "No images were assigned to this group in this experiment.";

        card.append(title, images, description);
        groupsGrid.appendChild(card);
    }
}

// Find the image nearest to its cluster center
function displaySimilarExample(centers) {
    let bestMatch = null;
    let bestDistance = Infinity;

    dataset.forEach(item => {
        const d = distance(
            item.feature,
            centers[item.cluster]
        );

        if (d < bestDistance) {
            bestDistance = d;
            bestMatch = item;
        }
    });

    if (!bestMatch) return;

    similarCard.innerHTML = "";

    const img = document.createElement("img");
    img.src = bestMatch.url;
    img.alt = "Representative image from discovered group";

    const info = document.createElement("div");
    info.className = "similar-info";

    info.innerHTML = `
        <h3>✨ Closest Matching Example</h3>
        <p>
            This image is closest to the centre of Pattern
            ${bestMatch.cluster + 1}.
            It represents the visual features of its group.
        </p>
        <p style="margin-top:8px;color:#42d9a0;">
            Discovered automatically from unlabelled data.
        </p>
    `;

    similarCard.append(img, info);
}

// Upload additional images
imageUpload.addEventListener("change", event => {
    const files = Array.from(event.target.files);

    files.forEach(file => {
        if (!file.type.startsWith("image/")) return;

        const url = URL.createObjectURL(file);

        dataset.push({
            id: dataset.length + 1,
            url,
            name: file.name,
            feature: null,
            cluster: null,
            isUploaded: true
        });
    });

    renderDataset();

    groupsGrid.innerHTML = "";

    discoveryMessage.innerHTML = `
        <span>📂</span>
        <div>
            <strong>New data added!</strong>
            <p>Train the model again to discover updated patterns.</p>
        </div>
    `;

    similarCard.innerHTML = `
        <div class="similar-placeholder">
            Train the model again to find a new matching example.
        </div>
    `;

    imageUpload.value = "";
});

// Training button
trainBtn.addEventListener("click", trainModel);

// Interactive quiz
document.querySelectorAll("#quizOptions button").forEach(button => {
    button.addEventListener("click", () => {
        const feedback =
            document.getElementById("quizFeedback");

        document.querySelectorAll("#quizOptions button")
            .forEach(option => {
                option.classList.remove(
                    "correct-answer", "wrong-answer"
                );
            });

        if (button.dataset.answer === "correct") {
            button.classList.add("correct-answer");
            feedback.textContent =
                "🎉 Correct! Unsupervised learning discovers patterns from unlabelled data.";
        } else {
            button.classList.add("wrong-answer");
            feedback.textContent =
                "Not quite! Remember: the machine discovers patterns without given labels.";
        }
    });
});

// Start application
loadSamples();
