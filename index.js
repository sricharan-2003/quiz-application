let quizQuestions = [
    { question: "What is JS?", options: ["HTML", "JavaScript", "CSS", "Python"], correct_option: "JavaScript" },
    { question: "Which language is used for styling web pages?", options: ["HTML", "JavaScript", "CSS", "Python"], correct_option: "CSS" },
    { question: "Which tag is used to define a hyperlink in HTML?", options: ["<a>", "<link>", "<href>", "<url>"], correct_option: "<a>" },
    { question: "Which HTML tag is used for inserting an image?", options: ["<img>", "<image>", "<pic>", "<src>"], correct_option: "<img>" },
    { question: "Which property is used to change text color in CSS?", options: ["font-color", "text-color", "color", "background-color"], correct_option: "color" },
    { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct_option: "Cascading Style Sheets" },
    { question: "Which operator is used for strict equality in JavaScript?", options: ["=", "==", "===", "!="], correct_option: "===" },
    { question: "Which event occurs when a user clicks on an HTML element?", options: ["onhover", "onclick", "onchange", "onsubmit"], correct_option: "onclick" },
    { question: "Which method is used to add an element at the end of an array in JavaScript?", options: ["push()", "pop()", "shift()", "unshift()"], correct_option: "push()" },
    { question: "Which HTML tag is used to create a numbered list?", options: ["<ul>", "<li>", "<ol>", "<dl>"], correct_option: "<ol>" }
];

let instructionsContainer = document.getElementById("instructions");
let questionContainer = document.getElementById("questions");
let resultContainer = document.getElementById("result");
let Question = document.getElementById("Question");
let start = document.getElementById("start");
let options = document.getElementsByClassName("option");
let timer = document.getElementById("timer");

let questioncount = 0;
let marks = 0;
let minutes = 9;
let seconds = 60;
let interval;

instructionsContainer.style.display = "block";
questionContainer.style.display = "none";
resultContainer.style.display = "none";

start.onclick = function() {
    
    if (!interval) {
        interval = setInterval(function() {
            seconds--;
            if(seconds < 0){
                minutes--;
                seconds = 59;
            }

            let sec = seconds < 10 ? "0" + seconds : seconds;
            let min = minutes < 10 ? "0" + minutes : minutes;
            timer.textContent = "Timer: " + min + ":" + sec;

            if (minutes <= 0 && seconds <= 0) {
                clearInterval(interval);
                instructionsContainer.style.display = "none";
                questionContainer.style.display = "none";
                resultContainer.style.display = "block";
                start.textContent = "Time's Up";
                result.textContent = "Marks : " + marks;
            }
        }, 1000);
    }

    if(questioncount == quizQuestions.length){
        instructionsContainer.style.display = "none";
        questionContainer.style.display = "none";
        resultContainer.style.display = "block";
        start.textContent="Try Again";
        questioncount=0;

        if(marks>15){
            result.textContent="You have cleared! Excellent Work "+marks;
        }else if(marks>10 && marks<=15){
            result.textContent="Nice Try! "+marks;
        }else{
            result.textContent="You failed. Try Again "+marks;
        }

        start.onclick = function() {
            questioncount = 0;
            marks = 0;
            minutes = 9;
            seconds = 60;
            instructionsContainer.style.display = "block";
            questionContainer.style.display = "none";
            resultContainer.style.display = "none";
            start.textContent = "Start";
            clearInterval(interval);
            interval = null;
        }
        return;
    }

    instructionsContainer.style.display = "none";
    questionContainer.style.display = "block";
    resultContainer.style.display = "none";
    start.textContent="Next";

    Question.textContent = quizQuestions[questioncount].question;
    for(let i=0; i<4; i++){
        options[i].textContent = quizQuestions[questioncount].options[i];
        options[i].style.backgroundColor = "white";
        options[i].disabled = false;
    }
    questioncount++;
}

for(let option of options){
    option.onclick = function() {
        if(option.textContent == quizQuestions[questioncount-1].correct_option){
            option.style.backgroundColor = "green";
            marks += 2;
        }else{
            option.style.backgroundColor = "red";
            for(let i of options){
                if(i.textContent == quizQuestions[questioncount-1].correct_option){
                    i.style.backgroundColor = "green";
                }
            }
            marks--;
        }
        for(let i of options){
            i.disabled = true;
        }
    }
}