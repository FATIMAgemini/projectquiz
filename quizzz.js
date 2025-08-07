const quizdata = [
  {
    question: "What does 'var' keyword do in JavaScript?",
    options: [
      "Declares a variable",
      "Defines a function",
      "Adds two numbers",
      "Saves data to a file",
      "Creates a loop"
    ],
    answer: "Declares a variable"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: [
      "//",
      "##",
      "--",
      "?",
      "!!"
    ],
    answer: "//"
  },
  {
    question: "How do you write a function in JavaScript?",
    options: [
      "function myFunc() {}",
      "def myFunc()",
      "create function myFunc()",
      "func: myFunc()",
      "function:myFunc[]"
    ],
    answer: "function myFunc() {}"
  },
  {
    question: "Which of the following is a string?",
    options: [
      "'hello'",
      "123",
      "true",
      "null",
      "[]"
    ],
    answer: "'hello'"
  },
  {
    question: "How do you create an array in JavaScript?",
    options: [
      "let arr = []",
      "let arr = {}",
      "let arr = ()",
      "let arr = <>",
      "let arr = //"
    ],
    answer: "let arr = []"
  },
  {
    question: "Which operator is used to compare value and type both?",
    options: [
      "===",
      "==",
      "=",
      "=>",
      "!="
    ],
    answer: "==="
  }
]
const questionNUM = document.getElementById("questionNo");
const questioN = document.getElementById("question");
const optionEL = document.querySelectorAll(".option");

const nextEL = document.getElementById("next-btn");
const resultEL = document.getElementById("result");
const scoreEL = document.getElementById("score");
const emojiEL = document.getElementById("emoji");



let currentquestionindex = 0;
let score = 0;

let answerselected = false;

function showquestion() {
  //destructuring
  const { question, options } = quizdata[currentquestionindex]
  questionNUM.textContent = `question ${currentquestionindex + 1} of ${quizdata.length}`;
  questioN.textContent = question;
  optionEL.forEach((option, index) => {

    option.textContent = options[index];
    option.classList.remove("correct", "incorrect");
    option.onclick = () => selection(option);
  }

  );
  answerselected = false;
  nextEL.disabled=true;
}
function selection(option) {
  if (!answerselected) {
    answerselected = true;
    const selectedanswer = option.textContent;
    const correctanswer = quizdata[currentquestionindex].answer;
    if (selectedanswer === correctanswer) {
      score++;
      option.classList.add("correct");
    }
    else {
      option.classList.add("incorrect");
      optionEL.forEach(op => {
        if (op.textContent === correctanswer) {
          op.classList.add("correct");
        }


      });
    }
    nextEL.disabled = false;
  }

}
function nexthere(){
  if(currentquestionindex<quizdata.length-1){
    currentquestionindex++;
    showquestion();
  }
  else{//later
showresult();
  }
}
nextEL.addEventListener("click",()=>{
  nexthere();})


  function showresult(){
    const quizEL=document.getElementById("quiz");
    quizEL.classList.add("hidden");
    resultEL.classList.remove("hidden");
    scoreEL.textContent=`${score} out of ${quizdata.length}`;



     // emoji logic (fixed)
let emoji = "";
if(score === quizdata.length){
  emoji = "🎉 Excellent!";
} else if(score >= quizdata.length / 2){
  emoji = "😊 Good job!";
} else {
  emoji = "😢 Try again!";
}
emojiEL.textContent = emoji;}



//intializ quiz
showquestion();



























