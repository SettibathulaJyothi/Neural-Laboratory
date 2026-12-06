
const dogs = [
  {
    name: "Golden Retriever",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400",
    features: [1, 1, 0, 1]
  },
  {
    name: "Labrador",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400",
    features: [1, 1, 1, 1]
  },
  {
    name: "Shepherd",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400",
    features: [1, 0, 1, 1]
  },
  {
    name: "Beagle",
    image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400",
    features: [1, 1, 0, 0]
  },
  {
    name: "Brown Dog",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400",
    features: [1, 1, 1, 0]
  }
];

const cats = [
  {
    name: "Orange Cat",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400",
    features: [0, 0, 1, 0]
  },
  {
    name: "Tabby Cat",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400",
    features: [0, 0, 0, 0]
  },
  {
    name: "White Cat",
    image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400",
    features: [0, 0, 1, 1]
  },
  {
    name: "Grey Cat",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400",
    features: [0, 1, 0, 0]
  },
  {
    name: "Black Cat",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400",
    features: [0, 0, 0, 1]
  }
];

// Teaching features:
// 1 = Dog-like face shape
// 2 = Longer muzzle
// 3 = Cat-like pointed ears
// 4 = Fluffy / coat appearance

const testAnimals = [
  {
    name: "New Golden Dog",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400",
    features: [1, 1, 0, 1],
    label: "Dog"
  },
  {
    name: "New Orange Cat",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400",
    features: [0, 0, 1, 0],
    label: "Cat"
  },
  {
    name: "New Labrador",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400",
    features: [1, 1, 1, 1],
    label: "Dog"
  },
  {
    name: "New Grey Cat",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400",
    features: [0, 1, 0, 0],
    label: "Cat"
  },
  {
    name: "New Brown Dog",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400",
    features: [1, 1, 1, 0],
    label: "Dog"
  }
];

let trained = false;
let selectedAnimal = null;
let uploadMode = false;
let uploadedURL = null;

// DISPLAY TRAINING DATA

function renderTrainingData() {
  const dogContainer = document.getElementById("dogTraining");
  const catContainer = document.getElementById("catTraining");

  dogContainer.innerHTML = dogs.map(dog => `
    <img src="${dog.image}" alt="${dog.name}" title="${dog.name}"
         loading="lazy">
  `).join("");

  catContainer.innerHTML = cats.map(cat => `
    <img src="${cat.image}" alt="${cat.name}" title="${cat.name}"
         loading="lazy">
  `).join("");
}

// DISPLAY TEST IMAGES

function renderTestImages() {
  const container = document.getElementById("testImages");

  container.innerHTML = testAnimals.map((animal, index) => `
    <div class="test-option" data-index="${index}" tabindex="0"
         role="button" aria-label="Select ${animal.name}">
      <img src="${animal.image}" alt="${animal.name}" loading="lazy">
      <span>${animal.name}</span>
    </div>
  `).join("");

  container.querySelectorAll(".test-option").forEach(card => {
    card.addEventListener("click", () => {
      selectAnimal(Number(card.dataset.index));
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectAnimal(Number(card.dataset.index));
      }
    });
  });
}

// SELECT AN IMAGE

function selectAnimal(index) {
  selectedAnimal = testAnimals[index];
  uploadMode = false;

  document.querySelectorAll(".test-option").forEach(card => {
    card.classList.toggle(
      "selected",
      Number(card.dataset.index) === index
    );
  });

  document.getElementById("imageUpload").value = "";

  document.getElementById("selectedArea").innerHTML = `
    <img src="${selectedAnimal.image}" alt="Selected animal">
    <div>
      <strong>${selectedAnimal.name}</strong>
      <p>New image selected successfully.</p>
    </div>
  `;

  document.getElementById("predictBtn").disabled = !trained;

  document.getElementById("predictionResult").innerHTML = `
    <div class="result-placeholder">
      <span>🎯</span>
      <h3>Image ready!</h3>
      <p>Click Predict Animal to classify this image.</p>
    </div>
  `;
}

// TRAIN THE MODEL

document.getElementById("trainBtn").addEventListener("click", () => {
  const button = document.getElementById("trainBtn");
  const status = document.getElementById("trainingStatus");

  button.disabled = true;
  button.textContent = "⏳ Training...";

  status.classList.remove("success");
  status.innerHTML = `
    <span class="status-dot"></span>
    Analysing labelled images and learning class differences...
  `;

  setTimeout(() => {
    trained = true;

    button.disabled = false;
    button.textContent = "✓ Model Trained";

    status.classList.add("success");
    status.innerHTML = `
      <span class="status-dot"></span>
      Model training completed! 10 labelled examples are ready.
      Select a new image to test your model.
    `;

    document.getElementById("predictBtn").disabled =
      !selectedAnimal || uploadMode;

  }, 1300);
});

// DISTANCE BETWEEN TWO FEATURE SETS

function calculateDistance(a, b) {
  return Math.sqrt(
    a.reduce((sum, value, index) => {
      return sum + Math.pow(value - b[index], 2);
    }, 0)
  );
}

// CLASSIFICATION USING NEAREST NEIGHBOUR

function classifyAnimal(features) {
  const trainingData = [
    ...dogs.map(item => ({ ...item, label: "Dog" })),
    ...cats.map(item => ({ ...item, label: "Cat" }))
  ];

  const ranked = trainingData.map(item => ({
    ...item,
    distance: calculateDistance(features, item.features)
  })).sort((a, b) => a.distance - b.distance);

  // Find the three closest labelled examples.
  const nearest = ranked.slice(0, 3);

  const dogVotes = nearest.filter(item => item.label === "Dog").length;
  const catVotes = nearest.filter(item => item.label === "Cat").length;

  const prediction = dogVotes > catVotes ? "Dog" : "Cat";
  const winningVotes = Math.max(dogVotes, catVotes);

  // Confidence here represents the winning share of nearest-neighbour
  // votes, not a calibrated probability from a real vision model.
  const confidence = Math.round((winningVotes / 3) * 100);

  return {
    prediction,
    confidence,
    nearest
  };
}

// PREDICT

document.getElementById("predictBtn").addEventListener("click", () => {
  if (!trained || !selectedAnimal || uploadMode) return;

  const result = classifyAnimal(selectedAnimal.features);

  const isDog = result.prediction === "Dog";
  const emoji = isDog ? "🐶" : "🐱";

  document.getElementById("predictionResult").innerHTML = `
    <div class="prediction-main">
      <div class="animal">${emoji}</div>
      <p>MODEL PREDICTION</p>
      <h3>${result.prediction}</h3>

      <div class="confidence-track">
        <div class="confidence-fill"
             style="width:${result.confidence}%"></div>
      </div>

      <div class="confidence-label">
        ${result.confidence}% nearest-neighbour vote agreement
      </div>

      <p style="margin-top:14px">
        The model compared the input features with its labelled
        training examples and selected the closest matching class.
      </p>
    </div>
  `;
});

// IMAGE UPLOAD

document.getElementById("imageUpload").addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image file.");
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please select an image smaller than 5 MB.");
    event.target.value = "";
    return;
  }

  if (uploadedURL) URL.revokeObjectURL(uploadedURL);

  uploadedURL = URL.createObjectURL(file);

  selectedAnimal = null;
  uploadMode = true;

  document.querySelectorAll(".test-option").forEach(card => {
    card.classList.remove("selected");
  });

  document.getElementById("selectedArea").innerHTML = `
    <img src="${uploadedURL}" alt="Uploaded image">
    <div>
      <strong>${file.name}</strong>
      <p>Image uploaded for visual observation.</p>
    </div>
  `;

  // A feature-based teaching simulation cannot inspect arbitrary
  // uploaded pixels. Keep upload as a preview, not a false prediction.
  document.getElementById("predictBtn").disabled = true;

  document.getElementById("predictionResult").innerHTML = `
    <div class="result-placeholder">
      <span>🖼️</span>
      <h3>Image uploaded!</h3>
      <p>
        You can observe your own image here. This teaching model
        predicts only from its built-in feature-labelled examples.
        It does not yet have a real image-recognition engine.
      </p>
    </div>
  `;
});

// MULTIPLE OBJECT CLASSIFICATION EXAMPLE

const mixedAnimals = [
  {
    name: "Cat 1",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500",
    type: "Cat"
  },
  {
    name: "Cat 2",
    image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=500",
    type: "Cat"
  },
  {
    name: "Dog 1",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500",
    type: "Dog"
  }
];

function renderMixedImages() {
  document.getElementById("mixedImages").innerHTML =
    mixedAnimals.map((animal, index) => `
      <div class="mixed-item ${animal.type.toLowerCase()}">
        <img src="${animal.image}" alt="Animal ${index + 1}"
             loading="lazy">
        <span>Input ${index + 1}</span>
      </div>
    `).join("");
}

document.getElementById("mixedBtn").addEventListener("click", () => {
  const catsCount = mixedAnimals.filter(a => a.type === "Cat").length;
  const dogsCount = mixedAnimals.filter(a => a.type === "Dog").length;

  document.getElementById("mixedOutput").innerHTML = `
    <h3 style="margin-bottom:15px;color:#17213c">
      🎯 Classification Output
    </h3>

    <div class="count-results">
      <div class="count-box">
        <strong>${catsCount}</strong>
        🐱 Cats
      </div>

      <div class="count-box">
        <strong>${dogsCount}</strong>
        🐶 Dogs
      </div>
    </div>

    <p style="margin-top:15px">
      The example contains ${catsCount} cats and ${dogsCount} dog.
    </p>
  `;
});

// KNOWLEDGE CHECK

const questions = [
  {
    question: "1. What is the main purpose of discriminative modelling?",
    options: [
      "To create new images",
      "To distinguish between different classes",
      "To store pictures",
      "To generate music"
    ],
    answer: 1,
    explanation:
      "Correct! A discriminative model learns to distinguish between classes."
  },
  {
    question: "2. What does a labelled dataset contain?",
    options: [
      "Only random images",
      "Images without names",
      "Examples with their correct labels",
      "Only computer programs"
    ],
    answer: 2,
    explanation:
      "Correct! A labelled dataset associates each example with its correct output."
  },
  {
    question: "3. A model receives a new cat image. What does it do?",
    options: [
      "Predicts its class",
      "Creates a new cat",
      "Deletes the image",
      "Changes the image colour"
    ],
    answer: 0,
    explanation:
      "Correct! It uses what it learned to predict the class of new input data."
  }
];

let currentQuestion = 0;
let quizScore = 0;
let questionAnswered = false;

function showQuestion() {
  const q = questions[currentQuestion];

  questionAnswered = false;

  document.getElementById("quizProgress").textContent =
    `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

  document.getElementById("quizQuestion").textContent = q.question;

  document.getElementById("quizFeedback").textContent = "";

  document.getElementById("nextQuizBtn").disabled = true;

  document.getElementById("nextQuizBtn").textContent =
    currentQuestion === questions.length - 1
      ? "See My Score →"
      : "Next Question →";

  document.getElementById("quizOptions").innerHTML =
    q.options.map((option, index) => `
      <button class="quiz-option" data-index="${index}">
        ${String.fromCharCode(65 + index)}. ${option}
      </button>
    `).join("");

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => checkAnswer(
      Number(button.dataset.index)
    ));
  });
}

function checkAnswer(selected) {
  if (questionAnswered) return;

  questionAnswered = true;

  const q = questions[currentQuestion];
  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.answer) {
      button.classList.add("correct");
    } else if (index === selected) {
      button.classList.add("wrong");
    }
  });

  if (selected === q.answer) {
    quizScore++;
    document.getElementById("quizFeedback").textContent =
      "✅ " + q.explanation;
  } else {
    document.getElementById("quizFeedback").textContent =
      "❌ Not quite! " + q.explanation;
  }

  document.getElementById("nextQuizBtn").disabled = false;
}

document.getElementById("nextQuizBtn").addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    document.getElementById("quizProgress").textContent =
      "QUIZ COMPLETED";

    document.getElementById("quizQuestion").textContent =
      `🎉 You scored ${quizScore} out of ${questions.length}!`;

    document.getElementById("quizOptions").innerHTML = `
      <p style="padding:12px;background:#edf8f1;border-radius:10px">
        ${
          quizScore === 3
            ? "Excellent! You understood the concept."
            : "Good effort! Review the learning sections and try again."
        }
      </p>
    `;

    document.getElementById("quizFeedback").textContent = "";

    document.getElementById("nextQuizBtn").textContent =
      "↻ Try Again";

    document.getElementById("nextQuizBtn").disabled = false;

    document.getElementById("nextQuizBtn").onclick = () => {
      currentQuestion = 0;
      quizScore = 0;
      document.getElementById("nextQuizBtn").onclick = null;
      showQuestion();
    };
  }
});

// INITIALISE APPLICATION

renderTrainingData();
renderTestImages();
renderMixedImages();
showQuestion();
