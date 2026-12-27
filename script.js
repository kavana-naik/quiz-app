const cards=document.querySelectorAll(".card");
const start=document.querySelector(".start");

const start_screen=document.querySelector(".start_screen");
const quiz_screen=document.querySelector(".quiz_screen");
const result_screen=document .querySelector(".result_screen");

const option=document.querySelectorAll(".option");
const Question=document.querySelector(".question");
const next=document.querySelector(".next");
console.log(cards);

const score_value = document.querySelector(".score_value");
const crct_value = document.querySelector(".crct_value");
const wrong_value = document.querySelector(".wrong_value");
const accuracy_value = document.querySelector(".accuracy");

const outer_ring = document.querySelector(".outer_ring");

const replaybtn = document.querySelector(".replay");

const questions={

/*HTML Questions*/
    html:[{question:"What does HTML stand for?",
        options:["High Text Markup Language","Hyper Text Markup Language","Hyperlinks Text Markup Language","Home Tool Markup language"],
        answer:"Hyper Text Markup Language"}, /*index=0*/

    {
        question:"Which tag is used to define metadata about an HTML document?",
        options:["<meta>","<body>","<title>","<footer>"],
        answer:"<meta>"
    }, /*index=1*/

    {
        question:"Which tag is used to create line break in HTML?",
        options:["<p>","<hr>","<br>","<line>"],
        answer:"<br>"
    },

    {
        question:"Which tag creates the largest heading by default?",
        options:["<heading>","<h6>","<h1>","<head>"],
        answer:"<h1>"
    },
    {
        question:"Which attribute gives alternative text for an image?",
        options:["alt","title","src","name"],
        answer:"alt"
    }],

/*CSS Questions*/    
    css:[{question:"Which CSS property controls whether an element's width and height include its padding and border?",
        options:["box-model","box-sizing","display","overflow"],
        answer:"box-sizing"},

    {
        question:"Which postition value keeps an element in normal document flow until scrolling reaches a defined threshold, then sticks it in place?",
        options:["realtive","absolute","sticky","fixed"],
        answer:"sticky"},

    {
        question:"Which CSS selector has the highest specificity?",
        options:["div.card p","#sidebar .nav-link",".btn.btn-primary:hover","ul>li a"],
            answer:"#sidebar .nav-link"
    },
    {
        question:"Which property changes the text color of an element?",
        options:["font-color","color","text-style","background-color"],
        answer:"color"
    },
    {
        question:"In the standard box model, which is the space between the content and the border?",
        options:["Margin","Outline","Gap","Padding"],
            answer:"padding"
    }],

/*JavaScript Questions*/
    javascript:[{question:"What does type of null return?",
            options:["null","undefined","object","boolean"],
            answer:"object"},
    {
        question:"Which array method creates a new array with elements that pass a test function?",
        options:["map()","filter()","reduce()","forEach()"],
        answer:"filter()"},
    {
        question:"Which keyword declares a block-scoped variable that cannot be reassigned?",
        options:["var","let","const","static"],
        answer:"const"
    },
    {
        question:"What does === check in javaScript?",
        options:["Value only","Type only","Both value and type","Whether a value is assingned"],
        answer:"Both value and type"
    },
    {
        question:"Which method selects the first element that matches a CSS selector?",
        options:["getElementById()","querySelector()","QuerySelectorAll()","getElementsByClassName()"],
        answer:"querySelector()"
    }],

/*General Questions*/
    general:[{question:"Which HTTP method is normally used to fech data from a server?",
        options:["GET","DELETE","CONNECT","TRACE"],
        answer:"GET"},

    {
        question:"Which HTTP status code means a request succeeded?",
        options:["200","400","401","503"],
        answer:"200"},

    {
        question:"Which component temporarily holds active programs and data so the CPU can access them quickly?",
        options:["Hard drive/SSD","RAM","Power Supplu Unit(PSU)","Motherboard chipset"],
        answer:"RAM"
    },
    {
        question:"What does URL stand for?",
        options:["Uniform Resource Locator","Universal Reference Link","Unified Resourse Language","User Request Location"],
        answer:"Uniform Resource Locator"
    },
    {
        question:"Which HTTP status code means 'Not Found'?",
        options:["200","301","500","404"],
            answer:"404"
    }]};

let answered=false;
let topic="";
let currentQuestions=""; /*array of questions*/
let questionNum=0; /*array index value*/
let score=0;

const showQuestion=()=>{
    const q=currentQuestions[questionNum]; /*whole question object*/
    Question.textContent=q.question;
    option.forEach((btn,i)=>{
        btn.textContent=q.options[i];
        btn.classList.remove("correct");
        btn.classList.remove("wrong");
    });
    answered=false;
}

option.forEach((opt)=>{
    opt.addEventListener("click",()=>{
        if(answered===true){
            return;
        }
        answered=true;
        const q=currentQuestions[questionNum]; /*getting the question along with its answer and options*/
        if(opt.textContent===q.answer){
            opt.classList.add("correct");
            score=score+1;
        }else{
            opt.classList.add("wrong");
        }
    });
});

cards.forEach((card)=>{
    card.addEventListener("click",()=>{
        cards.forEach((c)=>{
            c.classList.remove("selected");
        });
        card.classList.add("selected");
        topic=card.dataset.topic;
        console.log(topic);
    });
});

start.addEventListener("click",()=>{
    if(topic===""){
        alert("choose a topic");
        return;
    }else{
        console.log("your topic is:",topic);
        start_screen.classList.add("hidden");
        quiz_screen.classList.remove("hidden");
        currentQuestions=questions[topic];
        console.log(currentQuestions);
        showQuestion();
    }
});

next.addEventListener("click",()=>{
    if(answered===false){
        return;
    }
    questionNum++;
    if(questionNum < currentQuestions.length){
        showQuestion();
    }else{
        quiz_screen.classList.add("hidden");
        result_screen.classList.remove("hidden");
        score_value.textContent=score;
        crct_value.textContent=score;
        wrong_value.textContent=(currentQuestions.length)- score;
        accuracy_value.textContent = Math.round((score/(currentQuestions.length))*100);
        let accuracy_val=Math.round((score/(currentQuestions.length))*100);
        outer_ring.style.setProperty("--percentage", accuracy_val+"%");
    }

});

replaybtn.addEventListener("click",()=>{
    score = 0;
    questionNum = 0;
    answered = false;
    topic="";
    result_screen.classList.add("hidden");
    start_screen.classList.remove("hidden");
    cards.forEach((card)=>{
        card.classList.remove("selected");
    });
});


