
const questionInput = document.getElementById("questionInput");
const answerBox = document.getElementById("answerBox");
const askBtn = document.getElementById("askBtn");
const micBtn = document.getElementById("micBtn");
const listenBtn = document.getElementById("listenBtn");
const quizFeedback = document.getElementById("quizFeedback");

let currentAnswer = "";

// Get explanation
function getExplanation(question) {
    const q = question.toLowerCase();

    if (q.includes("loop")) {
        return "A loop is used to repeat a block of code multiple times.\n\nIn Java, we use for, while and do-while loops.\n\nTelugu: Loop ante oka code ni malli malli execute cheyadam.";
    }

    if (q.includes("java")) {
        return "Java is a programming language used to develop applications, websites and software.\n\nTelugu: Java anedi software and applications develop cheyadaniki use chese programming language.";
    }

    if (q.includes("oops") || q.includes("object oriented")) {
        return "OOP stands for Object-Oriented Programming. It organizes programs using objects and classes.\n\nThe four main concepts are Encapsulation, Inheritance, Polymorphism and Abstraction.";
    }

    if (q.includes("array")) {
        return "An array stores multiple values of the same data type in a single variable.\n\nTelugu: Array ante oke variable lo multiple values store cheyadam.";
    }

    if (q.includes("python")) {
        return "Python is a simple and popular programming language used in AI, web development, automation and data science.";
    }

    if (q.includes("variable")) {
        return "A variable is a named storage location used to store data.\n\nTelugu: Variable ante data ni store cheyadaniki use chese peru.";
    }

    if (q.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to structure webpages.";
    }

    if (q.includes("database") || q.includes("dbms")) {
        return "A database stores and organizes information so that it can be easily accessed, managed and updated.";
    }

    if (q.includes("computer")) {
        return "A computer is an electronic device that processes data and produces useful information.";
    }

    return "Let's understand your question step by step! Try asking about Java, loops, arrays, OOP, Python, variables, HTML or DBMS. You can also try asking in simple English.";
}

// Ask button
askBtn.addEventListener("click", function () {
    const question = questionInput.value.trim();

    if (!question) {
        answerBox.innerText = "Please type or speak your question first!";
        currentAnswer = "";
        return;
    }

    currentAnswer = getExplanation(question);
    answerBox.innerText = currentAnswer;
});

// Microphone button
micBtn.addEventListener("click", function () {
    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        answerBox.innerText =
            "Speech recognition is not supported in this browser. Please use Chrome or type your question.";
        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    micBtn.innerText = "🎙️ Listening...";

    recognition.onresult = function (event) {
        const spokenText = event.results[0][0].transcript;
        questionInput.value = spokenText;
    };

    recognition.onerror = function (event) {
        answerBox.innerText = "Microphone error: " + event.error;
    };

    recognition.onend = function () {
        micBtn.innerText = "🎤 Start Speaking";
    };

    recognition.start();
});

// Listen button
listenBtn.addEventListener("click", function () {
    if (!currentAnswer) {
        answerBox.innerText = "Please get an explanation first!";
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(currentAnswer);
    speech.lang = "en-IN";
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
});

// Quiz
const correctAnswer = "1";

document.querySelectorAll(".option").forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedAnswer = button.dataset.answer;

        if (selectedAnswer === correctAnswer) {
            quizFeedback.innerText = "🎉 Correct! Great job!";
            quizFeedback.style.color = "green";
        } else {
            quizFeedback.innerText = "❌ Incorrect! Try again!";
            quizFeedback.style.color = "red";
        }
    });
});
