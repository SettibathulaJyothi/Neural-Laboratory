
const $ = id => document.getElementById(id);

// ========================================
// NAVIGATION
// ========================================

function goTo(sectionId) {
  document.querySelectorAll(".section").forEach(section =>
    section.classList.remove("active")
  );

  document.querySelectorAll(".nav-btn").forEach(button =>
    button.classList.remove("active")
  );

  const section = $(sectionId);
  if (!section) return;

  section.classList.add("active");

  const nav = document.querySelector(
    `.nav-btn[data-section="${sectionId}"]`
  );

  if (nav) nav.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => goTo(button.dataset.section));
});

// ========================================
// TIMELINE DATA
// Every milestone has a unique visual.
// ========================================

const events = [
  {
    year: 1956,
    group: "early",
    title: "Birth of Artificial Intelligence",
    short: "John McCarthy coined the term Artificial Intelligence.",
    detail: "John McCarthy coined the term Artificial Intelligence in 1956 at the Dartmouth Summer Research Project. This event became an important starting point in the development of AI as a research field.",
    art: "🏛️",
    visual: "DARTMOUTH RESEARCH PROJECT",
    caption: "The beginning of AI research",
    fact: "1956 is widely considered the birth of AI as a research field.",
    colors: ["#dcecff", "#a5d6ef"]
  },
  {
    year: 1958,
    group: "early",
    title: "The Perceptron",
    short: "Frank Rosenblatt proposed the perceptron.",
    detail: "Frank Rosenblatt developed the perceptron, an early neural network model designed to recognize patterns. It helped lay the foundation for modern neural networks.",
    art: "🧠",
    visual: "INPUT → NEURONS → OUTPUT",
    caption: "An early neural network model",
    fact: "The perceptron was an important step in machine learning.",
    colors: ["#e9e2ff", "#c5b5ff"]
  },
  {
    year: 1964,
    group: "early",
    title: "ELIZA Chatbot",
    short: "An early conversational chatbot was developed.",
    detail: "ELIZA was an early chatbot developed by Joseph Weizenbaum. It used text-based conversation to imitate human interaction.",
    art: "💬",
    visual: "HUMAN ↔ ELIZA CHATBOT",
    caption: "Early human-computer conversation",
    fact: "ELIZA demonstrated how computers could imitate conversation.",
    colors: ["#d9f5ef", "#9be0d0"]
  },
  {
    year: 1982,
    group: "early",
    title: "Recurrent Neural Networks",
    short: "RNNs were designed to recognize patterns in sequences.",
    detail: "Recurrent Neural Networks process sequential information using connections that carry information from earlier inputs to later steps.",
    art: "🔁",
    visual: "INPUT → MEMORY → OUTPUT",
    caption: "Sequential information processing",
    fact: "RNNs are useful for processing sequential data.",
    colors: ["#fff0d9", "#ffd18b"]
  },
  {
    year: 1997,
    group: "early",
    title: "LSTM Architecture",
    short: "LSTM improved learning of long sequences.",
    detail: "Long Short-Term Memory (LSTM), introduced by Sepp Hochreiter and Jürgen Schmidhuber, is a recurrent neural network architecture designed to learn long-term dependencies.",
    art: "🔐",
    visual: "MEMORY CELL • GATES • SEQUENCE",
    caption: "Remembering useful information",
    fact: "LSTM networks help retain important information over longer sequences.",
    colors: ["#dcecff", "#a6c6ff"]
  },
  {
    year: 2011,
    group: "growth",
    title: "IBM Watson",
    short: "IBM Watson demonstrated advanced question answering.",
    detail: "IBM Watson became famous for competing on the television quiz show Jeopardy! It demonstrated how a computer could process natural-language questions and provide answers.",
    art: "🏆",
    visual: "QUESTION → IBM WATSON → ANSWER",
    caption: "AI question-answering system",
    fact: "Watson demonstrated the ability to answer natural-language questions.",
    colors: ["#e7e8fa", "#b9b9ec"]
  },
  {
    year: 2013,
    group: "growth",
    title: "Variational Autoencoders",
    short: "Variational Autoencoders (VAEs) were introduced.",
    detail: "VAEs are generative models that learn compressed representations of data and can generate new examples using patterns learned during training.",
    art: "🧩",
    visual: "ENCODER → LATENT SPACE → DECODER",
    caption: "Learning compressed representations",
    fact: "VAEs learn a latent representation of training data.",
    colors: ["#fce5ed", "#f5b6d0"]
  },
  {
    year: 2014,
    group: "growth",
    title: "Generative Adversarial Networks",
    short: "GANs introduced two competing neural networks.",
    detail: "GANs contain two neural networks: a Generator that creates content and a Discriminator that evaluates whether the content is real or generated.",
    art: "⚔️",
    visual: "GENERATOR ↔ DISCRIMINATOR",
    caption: "Two competing neural networks",
    fact: "The Generator and Discriminator improve through competition.",
    colors: ["#e2f5ff", "#a5dff4"]
  },
  {
    year: 2015,
    group: "growth",
    title: "Diffusion Models",
    short: "Diffusion models introduced a new generative approach.",
    detail: "Diffusion models learn to generate content by reversing a process that gradually adds noise to training data.",
    art: "🌫️",
    visual: "NOISE → LEARNED REVERSE PROCESS → IMAGE",
    caption: "Removing noise to generate images",
    fact: "Diffusion models became important in modern image generation.",
    colors: ["#eee8ff", "#cbb9ff"]
  },
  {
    year: 2016,
    group: "growth",
    title: "AlphaGo",
    short: "Google DeepMind's AlphaGo made history.",
    detail: "AlphaGo demonstrated how AI could learn and make strategic decisions by playing the board game Go. Its famous match against Lee Sedol attracted worldwide attention.",
    art: "⚫",
    visual: "GO BOARD • STRATEGY • DEEP LEARNING",
    caption: "AI playing the game of Go",
    fact: "AlphaGo made headlines for its match against Go champion Lee Sedol.",
    colors: ["#e6e9eb", "#b9c8d0"]
  },
  {
    year: 2017,
    group: "growth",
    title: "Transformer Architecture",
    short: "The Transformer architecture was proposed.",
    detail: "The Transformer architecture introduced an attention-based approach to processing information. It became a major foundation for modern language models.",
    art: "🔗",
    visual: "ATTENTION • ENCODER • DECODER",
    caption: "Attention-based AI architecture",
    fact: "Transformers use attention mechanisms to process information.",
    colors: ["#d9f4ed", "#9bdcca"]
  },
  {
    year: 2018,
    group: "modern",
    title: "GPT",
    short: "OpenAI introduced Generative Pre-trained Transformers.",
    detail: "GPT stands for Generative Pre-trained Transformer. GPT-1 demonstrated how a pre-trained Transformer language model could generate text.",
    art: "📝",
    visual: "GENERATIVE PRE-TRAINED TRANSFORMER",
    caption: "The beginning of the GPT series",
    fact: "GPT models learn patterns from large amounts of text.",
    colors: ["#fff0d9", "#ffd18b"]
  },
  {
    year: 2019,
    group: "modern",
    title: "GPT-2",
    short: "GPT-2 demonstrated improved text generation.",
    detail: "GPT-2 showed stronger language generation capabilities and could produce longer and more coherent passages of text.",
    art: "📖",
    visual: "LONGER • COHERENT • GENERATED TEXT",
    caption: "Improved AI text generation",
    fact: "GPT-2 improved the quality of generated text.",
    colors: ["#e5edff", "#b7caff"]
  },
  {
    year: 2020,
    group: "modern",
    title: "GPT-3",
    short: "GPT-3 introduced larger-scale language generation.",
    detail: "GPT-3 was a much larger language model that demonstrated impressive text generation and few-shot learning capabilities.",
    art: "📚",
    visual: "LARGE-SCALE LANGUAGE MODEL",
    caption: "Learning from examples in prompts",
    fact: "GPT-3 could perform different tasks using examples in a prompt.",
    colors: ["#f3e4ff", "#d9b3ff"]
  },
  {
    year: 2021,
    group: "modern",
    title: "DALL-E",
    short: "OpenAI launched DALL-E.",
    detail: "DALL-E was designed to generate images from textual descriptions. Users could describe an imagined scene and the system could produce an image.",
    art: "🎨",
    visual: "TEXT PROMPT → GENERATED IMAGE",
    caption: "Text-to-image generation",
    fact: "A text prompt can describe an image for an AI system to generate.",
    colors: ["#ffe5e0", "#ffb8a7"]
  },
  {
    year: 2022,
    group: "modern",
    title: "Generative AI Revolution",
    short: "Stable Diffusion, Midjourney and ChatGPT.",
    detail: "Stable Diffusion and Midjourney became notable image-generation platforms. ChatGPT was introduced, bringing conversational generative AI to a wide audience.",
    art: "🚀",
    visual: "TEXT • IMAGES • CONVERSATIONS",
    caption: "Generative AI reaches more people",
    fact: "2022 was an important year for public access to generative AI.",
    colors: ["#ddf5ff", "#9bdbf4"]
  },
  {
    year: 2023,
    group: "modern",
    title: "Advanced Generative AI",
    short: "GPT-4, Bing Chat, Gemini, Firefly and Llama.",
    detail: "OpenAI released GPT-4. Microsoft introduced Bing Chat, Google introduced Gemini (initially announced as Bard), Adobe introduced Firefly, and Meta introduced Llama.",
    art: "🌐",
    visual: "TEXT • IMAGE • MULTIMODAL AI",
    caption: "Expanding AI applications",
    fact: "Generative AI expanded across text, images and other applications.",
    colors: ["#e4eaff", "#aabfff"]
  }
];

// ========================================
// UNIQUE TIMELINE ARTWORK
// Creates separate illustrations locally.
// No external image URLs are needed.
// ========================================

function makeArtwork(event) {

  const [color1, color2] = event.colors;

  const symbols = {
    1956: ["🏛️", "RESEARCH"],
    1958: ["🧠", "NEURAL NETWORK"],
    1964: ["💬", "CHATBOT"],
    1982: ["🔁", "SEQUENCE"],
    1997: ["🔐", "MEMORY"],
    2011: ["🏆", "QUESTION ANSWERING"],
    2013: ["🧩", "LATENT SPACE"],
    2014: ["⚔️", "TWO NETWORKS"],
    2015: ["🌫️", "DIFFUSION"],
    2016: ["⚫", "GAME STRATEGY"],
    2017: ["🔗", "ATTENTION"],
    2018: ["📝", "GPT"],
    2019: ["📖", "GPT-2"],
    2020: ["📚", "GPT-3"],
    2021: ["🎨", "DALL-E"],
    2022: ["🚀", "GENERATIVE AI"],
    2023: ["🌐", "MULTIMODAL AI"]
  };

  const [symbol, tag] = symbols[event.year];

  const year = event.year;
  const art = event.art;

  // Different layouts for different kinds of AI milestones.

  let diagram = "";

  if ([1958, 1982, 1997, 2013, 2014, 2017].includes(year)) {
    diagram = `
      <rect x="410" y="105" width="245" height="115" rx="15"
            fill="white" opacity=".85"/>
      <circle cx="450" cy="140" r="10" fill="#087eae"/>
      <circle cx="450" cy="180" r="10" fill="#7657d7"/>
      <circle cx="530" cy="160" r="15" fill="#e9a13c"/>
      <circle cx="610" cy="140" r="10" fill="#087eae"/>
      <circle cx="610" cy="180" r="10" fill="#7657d7"/>
      <path d="M460 140 L515 160 L460 180 M545 160 L600 140 M545 160 L600 180"
            fill="none" stroke="#58748f" stroke-width="3"/>
      <text x="530" y="250" text-anchor="middle"
            font-size="13" fill="#28435a" font-weight="bold">
        LEARNING PATTERNS
      </text>`;
  } else if ([1964, 2011, 2018, 2019, 2020].includes(year)) {
    diagram = `
      <rect x="405" y="100" width="255" height="135" rx="14"
            fill="white" opacity=".9"/>
      <rect x="425" y="120" width="140" height="34" rx="9" fill="#dceeff"/>
      <rect x="520" y="170" width="120" height="34" rx="9" fill="#e8e0ff"/>
      <text x="495" y="142" text-anchor="middle" font-size="12"
            fill="#28435a">INPUT</text>
      <text x="580" y="192" text-anchor="middle" font-size="12"
            fill="#28435a">OUTPUT</text>
      <path d="M500 156 L570 170" stroke="#087eae"
            stroke-width="3" fill="none"/>`;
  } else if ([2021, 2022, 2023].includes(year)) {
    diagram = `
      <rect x="405" y="90" width="260" height="150" rx="15"
            fill="white" opacity=".88"/>
      <rect x="425" y="110" width="220" height="42" rx="9"
            fill="#e9e3ff"/>
      <text x="535" y="136" text-anchor="middle"
            font-size="13" fill="#513b9a" font-weight="bold">
        "CREATE SOMETHING..."
      </text>
      <rect x="425" y="165" width="65" height="55" rx="8" fill="#ffd9cc"/>
      <rect x="503" y="165" width="65" height="55" rx="8" fill="#c8e9ff"/>
      <rect x="581" y="165" width="64" height="55" rx="8" fill="#d9f1d9"/>
      <text x="457" y="199" text-anchor="middle" font-size="24">🖼️</text>
      <text x="535" y="199" text-anchor="middle" font-size="24">✨</text>
      <text x="613" y="199" text-anchor="middle" font-size="24">🎨</text>`;
  } else if (year === 2016) {
    diagram = `
      <rect x="420" y="80" width="220" height="220" rx="8"
            fill="#d8b88b"/>
      ${[0,1,2,3,4].map(i =>
        `<path d="M${445+i*40} 95 V285 M435 ${105+i*40} H625"
          stroke="#775b3c" stroke-width="2"/>`
      ).join("")}
      <circle cx="485" cy="145" r="12" fill="#152637"/>
      <circle cx="565" cy="185" r="12" fill="#ffffff" stroke="#555"/>
      <circle cx="525" cy="225" r="12" fill="#152637"/>
      <circle cx="605" cy="105" r="12" fill="#ffffff" stroke="#555"/>`;
  } else if (year === 1956) {
    diagram = `
      <rect x="410" y="105" width="245" height="135" rx="12"
            fill="#263e54"/>
      <rect x="430" y="125" width="205" height="75" rx="6"
            fill="#c3e6e6"/>
      <text x="532" y="153" text-anchor="middle"
            fill="#19364b" font-size="13" font-weight="bold">
        ARTIFICIAL
      </text>
      <text x="532" y="174" text-anchor="middle"
            fill="#19364b" font-size="13" font-weight="bold">
        INTELLIGENCE
      </text>
      <rect x="465" y="210" width="135" height="12" rx="5"
            fill="#8099aa"/>`;
  } else if (year === 2015) {
    diagram = `
      <rect x="410" y="100" width="245" height="135" rx="13"
            fill="white" opacity=".9"/>
      ${Array.from({length: 45}, (_,i) =>
        `<circle cx="${425+(i%9)*25}" cy="${115+Math.floor(i/9)*22}"
          r="${2+(i%3)}" fill="${i%2 ? "#087eae" : "#7657d7"}"
          opacity="${.25+(i%4)*.18}"/>`
      ).join("")}
      <path d="M430 250 H635" stroke="#087eae" stroke-width="3"/>
      <text x="530" y="270" text-anchor="middle"
            fill="#28435a" font-size="12">NOISE TO IMAGE</text>`;
  }

  return `
    <svg viewBox="0 0 750 330" xmlns="http://www.w3.org/2000/svg"
         role="img" aria-label="${event.year}: ${event.title}">
      <defs>
        <linearGradient id="bg${year}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color1}"/>
          <stop offset="100%" stop-color="${color2}"/>
        </linearGradient>
      </defs>

      <rect width="750" height="330" fill="url(#bg${year})"/>
      <circle cx="100" cy="60" r="85" fill="white" opacity=".15"/>
      <circle cx="700" cy="280" r="110" fill="white" opacity=".15"/>

      <text x="40" y="48" font-size="14" fill="#28435a"
            font-weight="bold" letter-spacing="2">
        AI HISTORY • ${year}
      </text>

      <text x="65" y="190" font-size="112">${symbol}</text>

      <text x="70" y="230" font-size="12"
            fill="#28435a" font-weight="bold">
        ${tag}
      </text>

      ${diagram}

      <rect x="40" y="270" width="670" height="38"
            rx="9" fill="white" opacity=".65"/>

      <text x="375" y="294" text-anchor="middle"
            font-size="13" fill="#28435a" font-weight="bold">
        ${event.visual}
      </text>
    </svg>
  `;
}

// ========================================
// TIMELINE RENDERING
// ========================================

const timelineList = $("timelineList");
const eventCard = $("eventCard");

function showEvent(event) {

  eventCard.innerHTML = `
    <div class="event-artwork">
      ${makeArtwork(event)}
    </div>

    <div class="event-content">
      <span class="event-label">AI HISTORY MILESTONE</span>

      <div class="event-year">${event.year}</div>

      <h2>${event.title}</h2>

      <p>${event.detail}</p>

      <p class="image-caption">🎨 ${event.caption}</p>

      <div class="event-hint">
        💡 Did you know? ${event.fact}
      </div>
    </div>
  `;
}

function renderTimeline(filter = "all") {

  timelineList.innerHTML = "";

  const filtered = events.filter(event =>
    filter === "all" || event.group === filter
  );

  filtered.forEach(event => {

    const button = document.createElement("button");
    button.className = "timeline-item";
    button.dataset.year = event.year;

    const year = document.createElement("span");
    year.className = "timeline-year";
    year.textContent = event.year;

    const dot = document.createElement("span");
    dot.className = "timeline-dot";

    const short = document.createElement("span");
    short.className = "timeline-short";
    short.textContent = event.title;

    button.append(year, dot, short);

    button.addEventListener("click", () => {

      document.querySelectorAll(".timeline-item").forEach(item =>
        item.classList.remove("active")
      );

      button.classList.add("active");
      showEvent(event);
    });

    timelineList.appendChild(button);
  });

  // Automatically select the first visible milestone.
  const first = filtered[0];

  if (first) {
    const firstButton = timelineList.querySelector(".timeline-item");
    firstButton.classList.add("active");
    showEvent(first);
  }
}

// Timeline filters

$("timelineFilter").addEventListener("click", event => {

  const button = event.target.closest(".filter-btn");
  if (!button) return;

  document.querySelectorAll(".filter-btn").forEach(item =>
    item.classList.remove("active")
  );

  button.classList.add("active");

  renderTimeline(button.dataset.filter);
});

// Start timeline
renderTimeline();

// ========================================
// HOW GENERATIVE AI WORKS
// ========================================

const steps = [
  {
    title: "Step 1: Collect Examples",
    text: "Imagine showing a computer thousands of pictures of cats. These pictures are examples that help the model learn.",
    fact: "More varied examples can help a model learn different patterns."
  },
  {
    title: "Step 2: Learn Patterns",
    text: "The AI model processes training data and learns patterns such as shapes, colours, textures and relationships.",
    fact: "AI learns patterns from data rather than simply memorising one picture."
  },
  {
    title: "Step 3: Generate Content",
    text: "After training, the model can use what it has learned to generate new content based on an instruction or prompt.",
    fact: "Different prompts can lead to different generated results."
  },
  {
    title: "Step 4: See the Result",
    text: "The system produces new content, such as an image, a paragraph, music or another form of media.",
    fact: "The generated result is not simply a copy of one training example."
  }
];

function showStep(index) {

  const step = steps[index];

  $("stepExplanation").innerHTML = `
    <h3>${step.title}</h3>
    <p>${step.text}</p>
    <div class="event-hint">💡 ${step.fact}</div>
  `;

  document.querySelectorAll(".step-card").forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });
}

document.querySelectorAll(".step-card").forEach(card => {
  card.addEventListener("click", () => {
    showStep(Number(card.dataset.step));
  });
});

showStep(0);

// ========================================
// PROMPT EXPLORER
// ========================================

$("promptBtn").addEventListener("click", () => {

  const prompt = $("promptInput").value.trim();

  if (!prompt) {
    $("promptResult").textContent = "Please enter a prompt first!";
    return;
  }

  $("promptResult").innerHTML = `
    <strong>✨ Your prompt:</strong>
    <p>${escapeHTML(prompt)}</p>
    <br>
    <strong>What happens next?</strong>
    <p>A Generative AI model could interpret this description
    and attempt to create an image based on it.</p>
    <span>🧠 This is a prompt-learning demonstration, not a live image-generation model.</span>
  `;
});

// ========================================
// GENERATIVE AI VS CONVENTIONAL AI
// ========================================

const comparisons = [
  {
    title: "Goal",
    generative: "Creates new content that resembles patterns learned from existing data. It can generate text, images, music and other media.",
    conventional: "Analyses, processes and classifies data to perform a defined task."
  },
  {
    title: "Training",
    generative: "Models can use techniques such as GANs, VAEs and autoregressive approaches.",
    conventional: "Models are typically trained using supervised, unsupervised or reinforcement learning techniques."
  },
  {
    title: "Dataset",
    generative: "Typically uses large amounts of diverse and representative training data.",
    conventional: "Often relies on curated datasets tailored to the task."
  },
  {
    title: "Output",
    generative: "Produces new content that can be creative, varied and sometimes unexpected.",
    conventional: "Produces predictions, classifications or other task-specific results."
  },
  {
    title: "Applications",
    generative: "Art, music, literature, gaming, design and content creation.",
    conventional: "Banking, healthcare, image recognition and language processing."
  }
];

function showComparison(index) {

  const item = comparisons[index];

  $("comparisonDetail").innerHTML = `
    <div class="detail-box generative">
      <h3>✨ ${item.title} – Generative AI</h3>
      <p>${item.generative}</p>
    </div>

    <div class="detail-box conventional">
      <h3>📊 ${item.title} – Conventional AI</h3>
      <p>${item.conventional}</p>
    </div>
  `;

  document.querySelectorAll(".compare-tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
  });
}

document.querySelectorAll(".compare-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    showComparison(Number(tab.dataset.index));
  });
});

showComparison(0);

// Comparison activity

$("createChoice").addEventListener("click", () => {

  $("choiceResult").innerHTML = `
    <strong>✨ Generative AI</strong><br>
    You asked the computer to create a new picture.
    This is content generation! The AI produces new content based on learned patterns.
  `;
});

$("recognizeChoice").addEventListener("click", () => {

  $("choiceResult").innerHTML = `
    <strong>🔍 Conventional AI</strong><br>
    You asked the computer to identify an existing picture.
    This is classification! The system predicts which category the picture belongs to.
  `;
});

// ========================================
// ACTIVITY ZONE
// ========================================

$("generateDemo").addEventListener("click", () => {

  const prompt = $("activityPrompt").value;

  $("generateOutput").innerHTML = `
    <strong>✨ Your selected prompt:</strong><br>
    "${escapeHTML(prompt)}"<br><br>
    <strong>Learning:</strong><br>
    This is an example of an instruction given to a Generative AI model.
    A real model could use this prompt to generate new content.
  `;
});

const objectFacts = {
  cat: ["Cat", "A cat belongs to the animal category.", "🐱"],
  dog: ["Dog", "A dog belongs to the animal category.", "🐶"],
  car: ["Car", "A car belongs to the vehicle category.", "🚗"],
  banana: ["Banana", "A banana belongs to the fruit category.", "🍌"]
};

$("recognizeDemo").addEventListener("click", () => {

  const selected = $("objectSelect").value;
  const result = objectFacts[selected];

  $("recognizeOutput").innerHTML = `
    <div style="font-size:40px">${result[2]}</div>
    <strong>🔍 Predicted category: ${result[0]}</strong><br>
    ${result[1]}<br><br>
    <strong>Learning:</strong> Classification assigns an input to a category.
    This is a simplified classroom example.
  `;
});

// ========================================
// PICTURE QUIZ
// ========================================

const questions = [
  {
    question: "Who coined the term Artificial Intelligence?",
    art: "🏛️",
    options: ["Alan Turing", "John McCarthy", "Frank Rosenblatt", "Bill Gates"],
    answer: 1,
    explanation: "John McCarthy coined the term Artificial Intelligence in 1956."
  },
  {
    question: "Which architecture was proposed in 2017?",
    art: "🔗",
    options: ["LSTM", "Perceptron", "Transformer", "GAN"],
    answer: 2,
    explanation: "The Transformer architecture was proposed in 2017."
  },
  {
    question: "Which system generates images from text descriptions?",
    art: "🎨",
    options: ["IBM Watson", "AlphaGo", "ELIZA", "DALL-E"],
    answer: 3,
    explanation: "DALL-E was designed to generate images from text prompts."
  },
  {
    question: "Which AI approach creates new content?",
    art: "✨",
    options: ["Generative AI", "Conventional AI", "Only robotics", "Only databases"],
    answer: 0,
    explanation: "Generative AI creates new content such as images and text."
  },
  {
    question: "Which is an example of image classification?",
    art: "🐱",
    options: ["Creating a new cat image", "Writing a poem", "Identifying a cat", "Generating music"],
    answer: 2,
    explanation: "Identifying an image as a cat is an image-classification task."
  },
  {
    question: "What is a prompt?",
    art: "📝",
    options: ["A computer virus", "An instruction given to AI", "A keyboard", "A dataset"],
    answer: 1,
    explanation: "A prompt is an instruction or input given to an AI system."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {

  answered = false;

  const q = questions[currentQuestion];

  $("questionNumber").textContent =
    `QUESTION ${currentQuestion + 1} / ${questions.length}`;

  $("scoreLabel").textContent = `⭐ Score: ${score}`;

  $("progressFill").style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  $("quizImage").src = makeQuizArtwork(q.art, currentQuestion);
  $("quizImage").alt = "Illustration for question " + (currentQuestion + 1);

  $("question").textContent = q.question;

  $("options").innerHTML = "";
  $("feedback").textContent = "";
  $("nextBtn").disabled = true;
  $("nextBtn").classList.remove("hidden");

  $("nextBtn").textContent =
    currentQuestion === questions.length - 1
      ? "See My Result →"
      : "Next Question →";

  q.options.forEach((option, index) => {

    const button = document.createElement("button");
    button.className = "quiz-option";

    button.textContent =
      `${String.fromCharCode(65 + index)}. ${option}`;

    button.addEventListener("click", () => selectAnswer(index));

    $("options").appendChild(button);
  });
}

// Create a small independent illustration for each quiz question.
function makeQuizArtwork(symbol, index) {

  const palettes = [
    ["#dcecff", "#a5d6ef"],
    ["#e9e2ff", "#c5b5ff"],
    ["#ffe5e0", "#ffb8a7"],
    ["#d9f5ef", "#9be0d0"],
    ["#fff0d9", "#ffd18b"],
    ["#f3e4ff", "#d9b3ff"]
  ];

  const [a, b] = palettes[index];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="700" height="280" viewBox="0 0 700 280">
      <defs>
        <linearGradient id="q${index}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${a}"/>
          <stop offset="100%" stop-color="${b}"/>
        </linearGradient>
      </defs>
      <rect width="700" height="280" rx="15" fill="url(#q${index})"/>
      <circle cx="110" cy="60" r="70" fill="white" opacity=".25"/>
      <circle cx="610" cy="220" r="90" fill="white" opacity=".25"/>
      <text x="350" y="165" text-anchor="middle" font-size="112">${symbol}</text>
      <text x="350" y="240" text-anchor="middle"
            font-size="15" fill="#28435a" font-weight="bold">
        AI EXPLORER • QUESTION ${index + 1}
      </text>
    </svg>
  `;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function selectAnswer(selected) {

  if (answered) return;

  answered = true;

  const q = questions[currentQuestion];

  document.querySelectorAll(".quiz-option").forEach((button, index) => {

    button.disabled = true;

    if (index === q.answer) {
      button.classList.add("correct");
    }

    if (index === selected && selected !== q.answer) {
      button.classList.add("wrong");
    }
  });

  if (selected === q.answer) {
    score++;
    $("feedback").textContent = "✅ Correct! " + q.explanation;
    $("feedback").style.color = "#198754";
  } else {
    $("feedback").textContent = "❌ Try to remember! " + q.explanation;
    $("feedback").style.color = "#c04444";
  }

  $("scoreLabel").textContent = `⭐ Score: ${score}`;
  $("nextBtn").disabled = false;
}

$("nextBtn").addEventListener("click", () => {

  if (!answered) return;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {

  $("quizImage").classList.add("hidden");
  $("question").classList.add("hidden");
  $("options").classList.add("hidden");
  $("feedback").classList.add("hidden");
  $("nextBtn").classList.add("hidden");

  $("quizResult").classList.remove("hidden");

  $("finalScore").textContent =
    `You scored ${score} out of ${questions.length}! ${
      score === 6
        ? "Excellent! You are an AI Explorer! 🌟"
        : score >= 4
        ? "Great job! Keep exploring AI! 👏"
        : "Good effort! Explore the lessons and try again! 💪"
    }`;
}

$("restartBtn").addEventListener("click", () => {

  currentQuestion = 0;
  score = 0;

  $("quizImage").classList.remove("hidden");
  $("question").classList.remove("hidden");
  $("options").classList.remove("hidden");
  $("feedback").classList.remove("hidden");
  $("nextBtn").classList.remove("hidden");

  $("quizResult").classList.add("hidden");

  loadQuestion();
});

// ========================================
// HELPER
// ========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ========================================
// START APPLICATION
// ========================================

loadQuestion();
