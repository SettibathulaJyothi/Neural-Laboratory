
const dataset = [
    {
        id: 1,
        name: "Boy with a ball",
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=500",
        features: ["person", "ball", "outdoor"],
        label: "Boy playing with a ball"
    },
    {
        id: 2,
        name: "Football",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=500",
        features: ["ball", "outdoor"],
        label: "Ball"
    },
    {
        id: 3,
        name: "T-shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        features: ["clothing"],
        label: "Clothing"
    },
    {
        id: 4,
        name: "Fashion clothing",
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500",
        features: ["clothing"],
        label: "Clothing"
    }
];

const labels = [
    "Boy playing with a ball",
    "Ball",
    "Clothing"
];

let modelTrained = false;
let trainingTimer = null;

// ELEMENTS

const datasetGrid = document.getElementById("datasetGrid");
const imageCount = document.getElementById("imageCount");
const trainImages = document.getElementById("trainImages");
const trainLabels = document.getElementById("trainLabels");
const trainStatus = document.getElementById("trainStatus");

const trainButton = document.getElementById("trainButton");
const progressWrap = document.getElementById("progressWrap");
const progressFill = document.getElementById("progressFill");
const trainingMessage = document.getElementById("trainingMessage");
const successMessage = document.getElementById("successMessage");

const uploadInput = document.getElementById("imageUpload");
const uploadEditor = document.getElementById("uploadEditor");
const uploadedPreview = document.getElementById("uploadedPreview");
const saveImage = document.getElementById("saveImage");

const predictionResult = document.getElementById("predictionResult");

// TABS

document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(t => {
            t.classList.remove("active");
        });

        document.querySelectorAll(".tab-panel").forEach(panel => {
            panel.classList.remove("active");
        });

        tab.classList.add("active");

        document.getElementById(tab.dataset.tab)
            .classList.add("active");

        updateStats();
    });
});

// DISPLAY DATASET

function renderDataset() {

    datasetGrid.innerHTML = "";

    dataset.forEach(item => {

        const card = document.createElement("div");
        card.className = "dataset-card";

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="dataset-content">

                <h4>${item.name}</h4>

                <div class="dataset-features">
                    ${item.features.map(feature =>
                        `<span>${feature}</span>`
                    ).join("")}
                </div>

                <select aria-label="Output label for ${item.name}">
                    <option value="">Choose label</option>
                    ${labels.map(label => `
                        <option value="${label}"
                            ${item.label === label ? "selected" : ""}>
                            ${label}
                        </option>
                    `).join("")}
                </select>

                <button class="remove-image">
                    ✕ Remove example
                </button>

            </div>
        `;

        const select = card.querySelector("select");

        select.addEventListener("change", () => {
            item.label = select.value;
            invalidateModel();
            updateStats();
        });

        card.querySelector(".remove-image").addEventListener("click", () => {

            const index = dataset.findIndex(d => d.id === item.id);

            if (index !== -1) {
                dataset.splice(index, 1);
            }

            invalidateModel();
            renderDataset();
            updateStats();
        });

        datasetGrid.appendChild(card);
    });

    updateStats();
}

// UPDATE COUNTS

function updateStats() {

    const count = dataset.length;

    const validLabels = new Set(
        dataset.filter(item => item.label).map(item => item.label)
    );

    imageCount.textContent =
        `${count} IMAGES`;

    trainImages.textContent = count;
    trainLabels.textContent = validLabels.size;

    trainStatus.textContent =
        modelTrained ? "Trained" : "Not trained";
}

// RESET MODEL AFTER DATA CHANGES

function invalidateModel() {

    modelTrained = false;

    clearInterval(trainingTimer);

    trainButton.disabled = false;
    trainButton.textContent = "⚡ Train My Model";

    progressWrap.classList.add("hidden");
    successMessage.classList.add("hidden");

    updateStats();
}

// IMAGE UPLOAD

let currentImageURL = null;

uploadInput.addEventListener("change", () => {

    const file = uploadInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose a valid image.");
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        alert("Please choose an image smaller than 8 MB.");
        uploadInput.value = "";
        return;
    }

    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
    }

    currentImageURL = URL.createObjectURL(file);

    uploadedPreview.src = currentImageURL;
    uploadEditor.classList.remove("hidden");

    document.getElementById("uploadLabel").value = "";

    document.querySelectorAll("#uploadFeatures input")
        .forEach(input => input.checked = false);
});

// SAVE UPLOADED IMAGE

saveImage.addEventListener("click", () => {

    const label = document.getElementById("uploadLabel").value;

    const features = [
        ...document.querySelectorAll("#uploadFeatures input:checked")
    ].map(input => input.value);

    if (!currentImageURL) {
        alert("Upload an image first.");
        return;
    }

    if (!label) {
        alert("Please select the correct output label.");
        return;
    }

    if (features.length === 0) {
        alert("Please select at least one image feature.");
        return;
    }

    dataset.push({
        id: Date.now(),
        name: "My uploaded image",
        image: currentImageURL,
        features: features,
        label: label,
        uploaded: true
    });

    currentImageURL = null;
    uploadInput.value = "";
    uploadEditor.classList.add("hidden");

    invalidateModel();
    renderDataset();

    alert("Your labelled image was added successfully!");
});

// TRAIN MODEL

trainButton.addEventListener("click", () => {

    if (dataset.length < 2) {
        alert("Please add at least two training examples.");
        return;
    }

    if (dataset.some(item => !item.label)) {
        alert("Please assign a correct label to every image.");
        return;
    }

    clearInterval(trainingTimer);

    modelTrained = false;
    trainButton.disabled = true;
    successMessage.classList.add("hidden");
    progressWrap.classList.remove("hidden");

    progressFill.style.width = "0%";

    let progress = 0;

    trainingMessage.textContent = "Reading labelled examples...";

    const messages = [
        "Reading labelled examples...",
        "Examining image features...",
        "Learning feature-label relationships...",
        "Preparing the prediction model...",
        "Finishing training..."
    ];

    trainingTimer = setInterval(() => {

        progress += 2;

        progressFill.style.width = progress + "%";

        const messageIndex = Math.min(
            Math.floor(progress / 22),
            messages.length - 1
        );

        trainingMessage.textContent = messages[messageIndex];

        if (progress >= 100) {

            clearInterval(trainingTimer);

            modelTrained = true;

            trainButton.disabled = false;
            trainButton.textContent = "✓ Model Trained";

            trainingMessage.textContent =
                "Your model has learned from the labelled examples!";

            successMessage.classList.remove("hidden");

            updateStats();
        }

    }, 40);
});

// PREDICTION USING NEAREST NEIGHBOUR

function calculateSimilarity(inputFeatures, trainedFeatures) {

    const allFeatures = [
        "person",
        "ball",
        "outdoor",
        "clothing"
    ];

    let matches = 0;

    allFeatures.forEach(feature => {

        const inputHasFeature = inputFeatures.includes(feature);
        const trainedHasFeature = trainedFeatures.includes(feature);

        if (inputHasFeature === trainedHasFeature) {
            matches++;
        }
    });

    return matches / allFeatures.length;
}

document.getElementById("predictButton")
    .addEventListener("click", () => {

        if (!modelTrained) {

            alert("Please train your model before making predictions.");

            document.querySelector('[data-tab="training"]').click();

            return;
        }

        const inputFeatures = [
            ...document.querySelectorAll("#testFeatures input:checked")
        ].map(input => input.value);

        if (inputFeatures.length === 0) {
            alert("Please select at least one feature.");
            return;
        }

        const predictions = dataset
            .filter(item => item.label && item.features.length > 0)
            .map(item => ({
                label: item.label,
                similarity: calculateSimilarity(
                    inputFeatures,
                    item.features
                )
            }))
            .sort((a, b) => b.similarity - a.similarity);

        if (predictions.length === 0) {
            alert("No valid labelled training examples found.");
            return;
        }

        const bestMatch = predictions[0];

        const matchPercentage = Math.round(
            bestMatch.similarity * 100
        );

        predictionResult.innerHTML = `

            <div class="result-icon">✓</div>

            <span class="eyebrow">PREDICTED OUTPUT LABEL</span>

            <h2>${bestMatch.label}</h2>

            <p>The closest training examples belong to this class.</p>

            <div class="confidence">

                <small>Feature similarity: ${matchPercentage}%</small>

                <div class="confidence-line">
                    <div style="width:${matchPercentage}%"></div>
                </div>

                <small>
                    Compared with ${dataset.length} labelled examples
                </small>

            </div>

        `;

    });

// INITIALIZE

renderDataset();
updateStats();
