// ================== QUESTIONS ==================
let questions = [
    {q:"1. Java is developed by?", options:["Microsoft","Sun Microsystems","Apple","Google"], answer:1},
    {q:"2. Which is not OOP principle?", options:["Encapsulation","Polymorphism","Compilation","Inheritance"], answer:2},
    {q:"3. HTML stands for?", options:["Hyper Text Markup Language","High Transfer Language","Hyperlinks Text Mark","None"], answer:0},
    {q:"4. CSS is used for?", options:["Styling","Programming","Database","Security"], answer:0},
    {q:"5. Java main method is?", options:["start()","main()","run()","execute()"], answer:1},
    {q:"6. Which is backend language?", options:["HTML","CSS","Java","Bootstrap"], answer:2},
    {q:"7. Which symbol ends Java statement?", options:[".",";","?","!"], answer:1},
    {q:"8. Which HTML tag is used to create hyperlink?", options:["anchor tag","link tag","href tag","heading tag"], answer:0},
    {q:"9. Which company owns Chrome?", options:["Microsoft","Apple","Google","IBM"], answer:2},
    {q:"10. CSS stands for?", options:["Color Style Sheet","Cascading Style Sheets","Creative Styling System","Computer Style Sheet"], answer:1}
];

// ================== VARIABLES ==================
let current = 0;
let score = 0;
let userName = "";
let selectedAnswers = new Array(questions.length).fill(null);
let bookmarks = [];

// ================== START QUIZ ==================
function startQuiz(){
    userName = document.getElementById("username").value;

    if(userName === ""){
        alert("Please enter your name");
        return;
    }

    switchScreen("loginScreen","quizScreen");
    loadQuestion();
}

// ================== LOAD QUESTION ==================
function loadQuestion(){
    let q = questions[current];

    document.getElementById("questionNumber").innerText =
        "Question " + (current+1) + " of " + questions.length;

    let html = "<div class='question'><h3>"+q.q+"</h3><div class='options'>";

    for(let i=0;i<q.options.length;i++){
        let checked = selectedAnswers[current] == i ? "checked" : "";

        html += `
            <label>
                <input type='radio' name='option' value='${i}' ${checked}
                onclick="toggleOption(this)">
                ${q.options[i]}
            </label>
        `;
    }

    html += "</div></div>";
    document.getElementById("questionBox").innerHTML = html;

    updateProgress();
    updateBookmarkDisplay();
}

// ================== TOGGLE OPTION ==================
function toggleOption(radio){
    if(selectedAnswers[current] == radio.value){
        radio.checked = false;
        selectedAnswers[current] = null;
    } else {
        selectedAnswers[current] = parseInt(radio.value);
    }
}

// ================== NAVIGATION ==================
function nextQuestion(){
    if(current < questions.length-1){
        current++;
        loadQuestion();
    } else {
        openReviewModal();
    }
}

function prevQuestion(){
    if(current > 0){
        current--;
        loadQuestion();
    }
}

// ================== BOOKMARK ==================
function bookmarkQuestion(){
    if(!bookmarks.includes(current)){
        bookmarks.push(current);
    } else {
        bookmarks = bookmarks.filter(q => q !== current);
    }
    updateBookmarkDisplay();
}

function updateBookmarkDisplay(){
    let list = document.getElementById("bookmarkList");

    if(bookmarks.length === 0){
        list.innerText = "";
        return;
    }

    let text = "⚠ Bookmarked Questions: ";
    bookmarks.forEach(q=>{
        text += "[" + (q+1) + "] ";
    });

    list.innerText = text;
}

// ================== REVIEW MODAL ==================
function openReviewModal(){

    let modal = document.getElementById("reviewModal");
    let reviewText = document.getElementById("reviewText");
    let bookmarkButtons = document.getElementById("bookmarkButtons");

    bookmarkButtons.innerHTML = "";

    if(bookmarks.length > 0){
        reviewText.innerText =
            "You have bookmarked questions. Click any to review:";

        bookmarks.forEach(q=>{
            let btn = document.createElement("button");
            btn.innerText = q+1;
            btn.classList.add("bookmark-btn");

            btn.onclick = function(){
                current = q;
                closeModal();
                loadQuestion();
            };

            bookmarkButtons.appendChild(btn);
        });
    } else {
        reviewText.innerText = "No bookmarked questions.";
    }

    modal.style.display = "flex";
}

function closeModal(){
    document.getElementById("reviewModal").style.display = "none";
}

function confirmSubmit(){
    calculateScore();
    closeModal();
    showResult();
}

// ================== CALCULATE SCORE ==================
function calculateScore(){
    score = 0;

    for(let i=0;i<questions.length;i++){
        if(selectedAnswers[i] === questions[i].answer){
            score++;
        }
    }
}

// ================== SHOW RESULT ==================
function showResult(){
    switchScreen("quizScreen","resultScreen");

    document.getElementById("finalUser").innerText =
        "Candidate: " + userName;

    document.getElementById("finalScore").innerText =
        score + " / " + questions.length;

    let percent = (score/questions.length)*100;

    let grade =
        percent>=80 ? "Excellent ⭐" :
        percent>=60 ? "Very Good 👍" :
        percent>=40 ? "Good 🙂" :
        "Needs Improvement ❌";

    document.getElementById("grade").innerText =
        "Performance: " + grade;

    launchConfetti();
}

// ================== PROGRESS BAR ==================
function updateProgress(){
    let progress =
        (current / questions.length) * 100;

    document.getElementById("progress").style.width =
        progress + "%";
}

// ================== SCREEN SWITCH ==================
function switchScreen(hide, show){
    document.getElementById(hide).classList.remove("active");

    setTimeout(()=>{
        document.getElementById(show).classList.add("active");
    },200);
}

// ================== RESTART ==================
function restartQuiz(){
    current = 0;
    score = 0;
    selectedAnswers.fill(null);
    bookmarks = [];

    switchScreen("resultScreen","loginScreen");
}

// ================== CONFETTI ==================
function launchConfetti(){
    for(let i=0;i<80;i++){
        let confetti = document.createElement("div");
        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random()*100 + "vw";

        confetti.style.backgroundColor =
            "hsl(" + Math.random()*360 + ",100%,50%)";

        confetti.style.animationDuration =
            (Math.random()*2+2)+"s";

        document.body.appendChild(confetti);

        setTimeout(()=>{
            confetti.remove();
        },3000);
    }
}