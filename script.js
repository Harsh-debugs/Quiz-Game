const header = document.getElementById("header");
const startBtn = document.getElementById("btn");
const quiz = document.getElementById("quiz");
const submit = document.getElementById("submit");
const submitBtn = document.getElementById("SubmitImg");
const score = document.getElementById("Score");
const scoreNo = document.getElementById("score-no");
const ansSpan = document.querySelectorAll(".Answer");

// Hide elements initially
quiz.style.display = "none";
submit.style.display = "none";
score.style.display = "none";
ansSpan.forEach((span) => {
    span.style.display = "none";
});

// Correct answers for each question
const correctAnswers = {
    q1: "Canberra",
    q2: "Mars",
    q3: "1945",
    q4: "Jane Austen",
    q5: "3.14",
    q6: "5",
    q7: "HyperText Markup Language",
    q8: "Pancreas",
    q9: "Parasite",
    q10: "Italy"
};

startBtn.addEventListener("click", () => {
    header.style.display = "none";
    quiz.style.display = "flex";
    submit.style.display = "flex";
});

submitBtn.addEventListener("click", () => {
    score.style.display = "flex";
    submit.style.display = "none";
    
    // Show all answers
    ansSpan.forEach((span) => {
        span.style.display = "flex";
    });
    
    // Calculate score
    let scoreCount = 0;
    
    // Check each question
    for (let i = 1; i <= 10; i++) {
        const questionName = `q${i}`;
        const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
        
        if (selectedOption) {
            // Get the label text for the selected option
            const selectedLabel = document.querySelector(`label[for="${selectedOption.id}"]`);
            
            if (selectedLabel && selectedLabel.textContent === correctAnswers[questionName]) {
                scoreCount++;
            }
        }
    }
    
    // Display score
    scoreNo.textContent = `${scoreCount}/10`;
});