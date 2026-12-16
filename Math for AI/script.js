
/* =====================================
   AI MATH LAB - UNIT 3
   Interactive learning application
===================================== */

let totalScore = 0;

function addScore(points=5){
  totalScore += points;
  document.getElementById("score").textContent = totalScore;
}

function feedback(id,message,type="correct"){
  const el=document.getElementById(id);
  el.textContent=message;
  el.className="feedback "+type;
}

// NAVIGATION
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll(".nav").forEach(n=>{
    if(n.dataset.page===id)n.classList.add("active");
  });
  window.scrollTo({top:0,behavior:"smooth"});
}

document.querySelectorAll(".nav").forEach(btn=>{
  btn.addEventListener("click",()=>showPage(btn.dataset.page));
});

document.querySelectorAll(".nav").forEach(btn=>{
  btn.addEventListener("click",()=>{});
});

// HERO BUTTON
document.querySelector(".hero .primary").addEventListener("click",()=>showPage("patterns"));

// MULTIPLICATION MODEL
const multiSlider=document.getElementById("multiSlider");

function updateMultiply(){
  const n=Number(multiSlider.value);
  const total=n*2;
  document.getElementById("multiValue").textContent=n;
  document.getElementById("multiCaption").textContent=`2 rows × ${n} columns`;
  document.getElementById("multiTotal").textContent=total;
  document.getElementById("multiEquation").textContent=`2 × ${n} = ${total}`;
  document.getElementById("multiExplain").textContent=
    `There are 2 rows with ${n} blocks in each row. Adding ${n} + ${n} gives ${total}.`;
  const grid=document.getElementById("multiGrid");
  grid.innerHTML="";
  grid.style.gridTemplateColumns=`repeat(${n},30px)`;
  for(let i=0;i<total;i++){
    const b=document.createElement("div");
    b.className="block";
    grid.appendChild(b);
  }
}
multiSlider.addEventListener("input",updateMultiply);
updateMultiply();

document.getElementById("patternCheck").addEventListener("click",()=>{
  const a=Number(document.getElementById("patternA").value);
  const b=Number(document.getElementById("patternB").value);
  if(a===9 && b===16){
    feedback("patternFeedback","🎉 Correct! These are 3² and 4². +10 points!");
    addScore(10);
  }else{
    feedback("patternFeedback","Try again! Hint: 1², 2², 3², 4², 5², 6².", "wrong");
  }
});

function newPattern(){
  document.getElementById("patternA").value="";
  document.getElementById("patternB").value="";
  document.getElementById("patternFeedback").textContent="";
}

// SQUARE NUMBER MODEL
const squareSlider=document.getElementById("squareSlider");

function updateSquare(){
  const n=Number(squareSlider.value);
  const total=n*n;
  document.getElementById("squareValue").textContent=`${n} × ${n}`;
  document.getElementById("squareCaption").textContent=`${n} × ${n} arrangement`;
  document.getElementById("squareTotal").textContent=total;
  document.getElementById("squareEquation").textContent=`${n} × ${n} = ${total}`;
  document.getElementById("squareExplain").textContent=
    `A square has ${n} rows and ${n} columns. ${n} multiplied by ${n} gives ${total}.`;
  const grid=document.getElementById("squareGrid");
  grid.innerHTML="";
  grid.style.setProperty("--size",n);
  for(let i=0;i<total;i++){
    const t=document.createElement("div");
    t.className="triangle";
    grid.appendChild(t);
  }
}
squareSlider.addEventListener("input",updateSquare);
updateSquare();

// PROBABILITY: COIN
let heads=0,tails=0;
document.getElementById("tossBtn").addEventListener("click",()=>{
  const coin=document.getElementById("coin");
  coin.textContent="🪙";
  coin.style.transform="rotateY(360deg)";
  const result=Math.random()<.5?"Heads":"Tails";
  setTimeout(()=>{
    coin.style.transform="rotateY(0deg)";
    coin.textContent=result==="Heads"?"H":"T";
    document.getElementById("coinResult").textContent=`You got ${result}!`;
    if(result==="Heads")heads++;else tails++;
    document.getElementById("heads").textContent=heads;
    document.getElementById("tails").textContent=tails;
  },350);
});
function resetCoin(){
  heads=0;tails=0;
  document.getElementById("heads").textContent=0;
  document.getElementById("tails").textContent=0;
  document.getElementById("coin").textContent="?";
  document.getElementById("coinResult").textContent="Ready to toss?";
}

// PROBABILITY: DICE
const diceFaces=["⚀","⚁","⚂","⚃","⚄","⚅"];
let rolls=0,sixes=0;
document.getElementById("rollBtn").addEventListener("click",()=>{
  const n=Math.floor(Math.random()*6)+1;
  rolls++;
  if(n===6)sixes++;
  document.getElementById("dice").textContent=diceFaces[n-1];
  document.getElementById("diceResult").textContent=`You rolled ${n}!`;
  document.getElementById("rollCount").textContent=rolls;
  document.getElementById("sixCount").textContent=sixes;
});
function resetDice(){
  rolls=0;sixes=0;
  document.getElementById("dice").textContent="⚀";
  document.getElementById("diceResult").textContent="Ready to roll?";
  document.getElementById("rollCount").textContent=0;
  document.getElementById("sixCount").textContent=0;
}

// SPINNER
const spinnerColors=[
  "Red","Red","Red","Red","Blue","Blue","Green","Yellow"
];
const colorHex={Red:"#f45151",Blue:"#3686f5",Green:"#27bd8d",Yellow:"#ffbd40"};
let spinAngle=0;
document.getElementById("spinBtn").addEventListener("click",()=>{
  const choice=document.getElementById("colourChoice").value;
  const result=spinnerColors[Math.floor(Math.random()*spinnerColors.length)];
  spinAngle+=1440+Math.random()*360;
  const spinner=document.getElementById("spinner");
  spinner.style.transform=`rotate(${spinAngle}deg)`;
  document.getElementById("spinResult").textContent="Spinning...";
  document.getElementById("spinProbability").textContent="";
  setTimeout(()=>{
    document.getElementById("spinResult").textContent=`Result: ${result}`;
    const count=spinnerColors.filter(c=>c===choice).length;
    document.getElementById("spinProbability").textContent=
      `${choice} probability = ${count}/8 = ${(count/8*100).toFixed(1)}%`;
    if(choice===result){
      document.getElementById("spinResult").textContent+= " 🎉 Your prediction was correct!";
      addScore(5);
    }else{
      document.getElementById("spinResult").textContent+=" Keep experimenting!";
    }
  },1000);
});

// STATISTICS
function loadData(){
  document.getElementById("dataInput").value="10, 20, 20, 30, 40, 50";
  analyzeData();
}
document.getElementById("analyzeBtn").addEventListener("click",analyzeData);

function analyzeData(){
  const raw=document.getElementById("dataInput").value.trim();
  const values=raw.split(",").map(v=>v.trim());
  const data=values.map(Number);
  if(!raw || data.length===0 || data.some(v=>v==="" || !Number.isFinite(v))){
    document.getElementById("dataError").textContent="Please enter valid numbers separated by commas.";
    return;
  }
  if(data.length>100){
    document.getElementById("dataError").textContent="Please enter no more than 100 numbers.";
    return;
  }
  document.getElementById("dataError").textContent="";
  const sorted=[...data].sort((a,b)=>a-b);
  const mean=data.reduce((a,b)=>a+b,0)/data.length;
  const mid=Math.floor(sorted.length/2);
  const median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
  const counts={};
  data.forEach(n=>counts[n]=(counts[n]||0)+1);
  const maxCount=Math.max(...Object.values(counts));
  const modes=Object.keys(counts).filter(k=>counts[k]===maxCount);
  const mode=maxCount===1?"No mode":modes.join(", ");
  const range=sorted[sorted.length-1]-sorted[0];

  document.getElementById("mean").textContent=Number(mean.toFixed(2));
  document.getElementById("median").textContent=median;
  document.getElementById("mode").textContent=mode;
  document.getElementById("range").textContent=range;
  document.getElementById("dataExplain").textContent=
    `Your dataset contains ${data.length} values. Their sum is ${data.reduce((a,b)=>a+b,0)}. The average is ${mean.toFixed(2)}.`;
  addScore(5);
}
analyzeData();

// GRAPH BUILDER
function updateGraph(){
  const inputs=[...document.querySelectorAll(".graph-value")];
  const names=["Apples","Bananas","Oranges","Grapes"];
  const values=inputs.map(i=>Number(i.value));
  if(values.some(v=>!Number.isInteger(v)||v<0||v>100)){
    alert("Enter whole numbers between 0 and 100.");
    return;
  }
  const graph=document.getElementById("barGraph");
  graph.innerHTML="";
  const max=Math.max(...values,1);
  values.forEach((v,i)=>{
    const item=document.createElement("div");
    item.className="bar-item";
    const number=document.createElement("strong");
    number.textContent=v;
    const bar=document.createElement("div");
    bar.className="bar";
    bar.style.height=(v/max*100)+"%";
    const label=document.createElement("small");
    label.textContent=names[i];
    item.append(number,bar,label);
    graph.appendChild(item);
  });
}
document.getElementById("graphBtn").addEventListener("click",updateGraph);
updateGraph();

// QUESTION GENERATOR
const questionBank=[
  {topic:"pattern",difficulty:"easy",q:"What is the next number? 2, 4, 6, 8, ?",hint:"Add the same number each time.",a:"10",explain:"The pattern increases by 2."},
  {topic:"pattern",difficulty:"easy",q:"Find the missing number: 5, 10, 15, ?, 25",hint:"Look at the difference between consecutive numbers.",a:"20",explain:"Add 5 each time."},
  {topic:"pattern",difficulty:"medium",q:"Find the next number: 1, 4, 9, 16, ?",hint:"These are square numbers.",a:"25",explain:"The sequence is 1², 2², 3², 4², 5²."},
  {topic:"pattern",difficulty:"hard",q:"Find the next number: 3, 6, 12, 24, ?",hint:"What happens when you multiply each number by 2?",a:"48",explain:"Each number is multiplied by 2."},
  {topic:"multiplication",difficulty:"easy",q:"What is 2 × 7?",hint:"Add 7 twice.",a:"14",explain:"2 × 7 = 14."},
  {topic:"multiplication",difficulty:"medium",q:"A pattern has 2 rows and 11 columns. How many blocks?",hint:"Multiply the rows by the columns.",a:"22",explain:"2 × 11 = 22."},
  {topic:"multiplication",difficulty:"hard",q:"What is 12 × 8?",hint:"Think of 10 × 8 plus 2 × 8.",a:"96",explain:"80 + 16 = 96."},
  {topic:"probability",difficulty:"easy",q:"A coin has two equally likely sides. What is the probability of Heads in percentage?",hint:"There is one favourable outcome out of two.",a:"50",explain:"1/2 × 100 = 50%."},
  {topic:"probability",difficulty:"medium",q:"What is the probability of rolling a 6 on a fair six-sided die, as a fraction?",hint:"There is one favourable outcome among six.",a:"1/6",explain:"Only one of the six outcomes is a 6."},
  {topic:"probability",difficulty:"hard",q:"A bag has 3 red and 7 blue balls. What is the probability of selecting a red ball, in percentage?",hint:"Divide the red balls by the total balls.",a:"30",explain:"3/10 × 100 = 30%."},
  {topic:"statistics",difficulty:"easy",q:"Find the mean of 2, 4 and 6.",hint:"Add all numbers and divide by 3.",a:"4",explain:"(2 + 4 + 6) / 3 = 4."},
  {topic:"statistics",difficulty:"medium",q:"Find the median of 3, 7, 9, 11, 15.",hint:"Find the middle value.",a:"9",explain:"9 is the middle value."},
  {topic:"statistics",difficulty:"hard",q:"Find the range of 12, 25, 8, 30, 17.",hint:"Subtract the smallest from the largest.",a:"22",explain:"30 − 8 = 22."},
  {topic:"statistics",difficulty:"easy",q:"Find the mode of 2, 3, 3, 4, 5.",hint:"Which value appears most often?",a:"3",explain:"3 appears twice."}
];

let currentQuestion=null;
let hintUsed=false;

function generateQuestion(){
  const topic=document.getElementById("genTopic").value;
  const difficulty=document.getElementById("genDifficulty").value;
  let pool=questionBank.filter(q=>
    (topic==="all"||q.topic===topic)&&q.difficulty===difficulty
  );
  if(pool.length===0){
    pool=questionBank.filter(q=>topic==="all"||q.topic===topic);
  }
  currentQuestion=pool[Math.floor(Math.random()*pool.length)];
  hintUsed=false;
  document.getElementById("questionText").textContent=currentQuestion.q;
  document.getElementById("questionHint").textContent="";
  document.getElementById("generatedAnswer").value="";
  document.getElementById("generatedFeedback").textContent="";
  document.getElementById("questionAnswerArea").classList.remove("hidden");
  document.getElementById("nextGenerated").classList.add("hidden");
}
document.getElementById("generateBtn").addEventListener("click",generateQuestion);
document.getElementById("hintBtn").addEventListener("click",()=>{
  if(!currentQuestion)return;
  document.getElementById("questionHint").textContent="💡 Hint: "+currentQuestion.hint;
  hintUsed=true;
});
document.getElementById("submitGenerated").addEventListener("click",()=>{
  if(!currentQuestion)return;
  const answer=document.getElementById("generatedAnswer").value.trim();
  if(!answer){
    feedback("generatedFeedback","Enter your answer first.","wrong");
    return;
  }
  const correct=answer.toLowerCase()===currentQuestion.a.toLowerCase();
  if(correct){
    feedback("generatedFeedback","🎉 Correct! "+currentQuestion.explain);
    if(!document.getElementById("generatedFeedback").dataset.scored){
      addScore(hintUsed?3:5);
      document.getElementById("generatedFeedback").dataset.scored="yes";
    }
  }else{
    feedback("generatedFeedback","Not quite! Try again. Think about the hint.","wrong");
    return;
  }
  document.getElementById("generatedFeedback").dataset.scored="";
  document.getElementById("nextGenerated").classList.remove("hidden");
});
document.getElementById("nextGenerated").addEventListener("click",generateQuestion);

// QUIZ
const quizQuestions=[
  {q:"What is the next number? 2, 4, 6, 8, ?",o:["9","10","12","14"],a:"10",e:"The numbers increase by 2."},
  {q:"What is the square of 5?",o:["10","20","25","30"],a:"25",e:"5 × 5 = 25."},
  {q:"What is the probability of Heads on a fair coin?",o:["25%","50%","75%","100%"],a:"50%",e:"There are two equally likely outcomes."},
  {q:"What is the mean of 4, 6, 8?",o:["4","6","8","18"],a:"6",e:"(4 + 6 + 8) / 3 = 6."},
  {q:"Which measure gives the most frequently occurring value?",o:["Mean","Median","Mode","Range"],a:"Mode",e:"Mode is the most frequently occurring value."}
];
let quizIndex=0,quizScore=0,quizLocked=false;

function startQuiz(){
  quizIndex=0;
  quizScore=0;
  document.getElementById("quizEnd").classList.add("hidden");
  document.getElementById("quizQuestion").classList.remove("hidden");
  document.getElementById("quizOptions").classList.remove("hidden");
  document.getElementById("quizFeedback").textContent="";
  document.getElementById("nextQuiz").classList.add("hidden");
  renderQuiz();
}
function renderQuiz(){
  quizLocked=false;
  const q=quizQuestions[quizIndex];
  document.getElementById("quizProgress").textContent=`Question ${quizIndex+1} of ${quizQuestions.length}`;
  document.getElementById("quizPoints").textContent=quizScore;
  document.getElementById("progressFill").style.width=((quizIndex+1)/quizQuestions.length*100)+"%";
  document.getElementById("quizQuestion").textContent=q.q;
  document.getElementById("quizFeedback").textContent="";
  document.getElementById("nextQuiz").classList.add("hidden");
  const options=document.getElementById("quizOptions");
  options.innerHTML="";
  q.o.forEach(option=>{
    const btn=document.createElement("button");
    btn.className="quiz-option";
    btn.textContent=option;
    btn.addEventListener("click",()=>answerQuiz(option,btn));
    options.appendChild(btn);
  });
}
function answerQuiz(answer,button){
  if(quizLocked)return;
  quizLocked=true;
  const q=quizQuestions[quizIndex];
  const correct=answer===q.a;
  document.querySelectorAll(".quiz-option").forEach(btn=>{
    btn.disabled=true;
    if(btn.textContent===q.a)btn.classList.add("selected");
  });
  if(correct){
    quizScore+=10;
    addScore(10);
    feedback("quizFeedback","🎉 Correct! "+q.e);
  }else{
    feedback("quizFeedback","The correct answer is "+q.a+". "+q.e,"wrong");
  }
  document.getElementById("quizPoints").textContent=quizScore;
  document.getElementById("nextQuiz").classList.remove("hidden");
}
document.getElementById("nextQuiz").addEventListener("click",()=>{
  quizIndex++;
  if(quizIndex<quizQuestions.length)renderQuiz();
  else{
    document.getElementById("quizQuestion").classList.add("hidden");
    document.getElementById("quizOptions").classList.add("hidden");
    document.getElementById("nextQuiz").classList.add("hidden");
    document.getElementById("quizEnd").classList.remove("hidden");
    document.getElementById("finalScore").textContent=`You scored ${quizScore} out of 50!`;
  }
});

startQuiz();
