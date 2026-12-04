const quizQuestions = [
    { question: "What does CPU stand for?", answer: "Central Processing Unit" },
    { question: "Which language is used to style web pages?", answer: "CSS" },
    { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
    { question: "Which number system uses only 0 and 1?", answer: "Binary" },
    { question: "Which JavaScript function displays a popup message?", answer: "alert" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer !== null &&
            userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();
