// quiz questions
    const questions = [
      {
        question: "What does HTML stand for?",
        a: "Hyper Text Makeup Language",
        b: "Hyper Text Markup Language",
        c: "Home Tool Markup Language",
        d: "Hyperlinks and Text Markup Language",
        correct: "b"
      },
      {
        question: "Which language runs in a browser?",
        a: "JavaScript",
        b: "Python",
        c: "C++",
        d: "Java",
        correct: "a"
      },
      {
        question: "CSS is used for?",
        a: "Styling web pages",
        b: "Programming logic",
        c: "Database storage",
        d: "Server hosting",
        correct: "a"
      }
    ];

    let current = 0;
    let score = 0;

    // show first question
    showQuestion();

    function showQuestion() {
      if (current < questions.length) {
        let q = questions[current];
        document.getElementById("question").textContent = q.question;
        document.getElementById("aBtn").textContent = q.a;
        document.getElementById("bBtn").textContent = q.b;
        document.getElementById("cBtn").textContent = q.c;
        document.getElementById("dBtn").textContent = q.d;
      } else {
        document.getElementById("question").textContent = "🎉 Quiz finished!";
        document.getElementById("aBtn").style.display = "none";
        document.getElementById("bBtn").style.display = "none";
        document.getElementById("cBtn").style.display = "none";
        document.getElementById("dBtn").style.display = "none";
        document.getElementById("score").textContent = "You scored " + score + "/" + questions.length;
      }
    }

    function chooseAnswer(answer) {
      if (questions[current].correct === answer) {
        score++;
      }
      current++;
      showQuestion();
    }