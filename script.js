const questions = [

{
question:"What is the capital of India?",
options:["Mumbai","Delhi","Chennai","Kolkata"],
answer:"Delhi"
},

{
question:"How many days are there in a week?",
options:["5","6","7","8"],
answer:"7"
},

{
question:"Which planet is known as the Red Planet?",
options:["Earth","Mars","Jupiter","Venus"],
answer:"Mars"
},

{
question:"How many months are there in a year?",
options:["10","11","12","13"],
answer:"12"
},

{
question:"Which animal is called the King of the Jungle?",
options:["Tiger","Elephant","Lion","Bear"],
answer:"Lion"
},

{
question:"What is the national bird of India?",
options:["Peacock","Parrot","Crow","Eagle"],
answer:"Peacock"
},

{
question:"How many colors are there in a rainbow?",
options:["5","6","7","8"],
answer:"7"
},

{
question:"Which is the largest ocean in the world?",
options:["Indian Ocean","Atlantic Ocean","Pacific Ocean","Arctic Ocean"],
answer:"Pacific Ocean"
},

{
question:"What is the currency of India?",
options:["Dollar","Rupee","Euro","Yen"],
answer:"Rupee"
},

{
question:"Which festival is known as the Festival of Lights?",
options:["Pongal","Christmas","Diwali","Eid"],
answer:"Diwali"
}

];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

function loadQuestion(){

if(currentQuestion >= questions.length){

document.getElementById("quiz").style.display = "none";

document.getElementById("result").classList.remove("hide");

document.getElementById("finalScore").innerHTML =
`Your Score: ${score}/${questions.length}`;

let message = "";

if(score >= 8){
message = "Excellent Performance 🌟";
}
else if(score >= 5){
message = "Good Job 👍";
}
else{
message = "Keep Practicing 📚";
}

document.getElementById("message").innerHTML = message;

return;
}

document.getElementById("liveScore").innerHTML =
`Score: ${score}/${questions.length}`;

let q = questions[currentQuestion];

questionEl.innerHTML =
`${currentQuestion + 1}. ${q.question}`;

optionsEl.innerHTML = "";

q.options.forEach(option => {

let btn = document.createElement("button");

btn.innerHTML = option;

btn.classList.add("option");

btn.onclick = function(){

if(option === q.answer){
score++;
}

currentQuestion++;

loadQuestion();

};

optionsEl.appendChild(btn);

});

}

loadQuestion();