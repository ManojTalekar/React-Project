import React, { useState, useEffect } from "react";
import { quizData } from "./quizData"; // Make sure this is structured correctly

export default function QuizApp() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [myAnswer, setMyAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isFinished, setIsFinished] = useState(false); // <-- Added state for result screen

  useEffect(() => {
    if (started) {
      const selectedQuestions = quizData[category];

      if (selectedQuestions && selectedQuestions.length > 0) {
        setQuestions(selectedQuestions);
        setCurrentQuestion(0);
        setMyAnswer(null);
        setScore(0);
        setShowAnswer(false);
        setTimeLeft(15);
        setIsFinished(false);  // reset finished state on new start
      } else {
        alert("No questions found for this category. Please select another category.");
        setStarted(false);
      }
    }
  }, [started, category]);

  useEffect(() => {
    if (!started) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, started]);

  const handleStart = (e) => {
    e.preventDefault();
    if (!name.trim() || !category) return;
    setStarted(true);
  };

  const checkAnswer = (option) => {
    if (showAnswer) return;

    setMyAnswer(option);
    setShowAnswer(true);

    if (option === questions[currentQuestion].answer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNext = () => {
    setShowAnswer(false);
    setMyAnswer(null);
    setTimeLeft(15);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setIsFinished(true);
      setStarted(false);
    }
  };

  // Show result screen after quiz finished
  if (isFinished) {
    return (
      <div className="container mt-5">
        <div className="card p-4 shadow bg-dark text-white rounded text-center">
          <h2>Quiz Completed!</h2>
          <h3>
            {name}, your score is {score} out of {questions.length}
          </h3>
          <button
            className="btn btn-primary mt-3"
            onClick={() => {
              // Reset all states to start over
              setIsFinished(false);
              setStarted(false);
              setName("");
              setCategory("");
              setScore(0);
              setCurrentQuestion(0);
            }}
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  // Show start form if quiz not started
  if (!started) {
    return (
      <div className="container mt-5">
        <h2>Welcome to the Quiz App</h2>
        <form onSubmit={handleStart}>
          <div className="mb-3">
            <label htmlFor="nameInput" className="form-label">
              Your Name
            </label>
            <input
              id="nameInput"
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="categorySelect" className="form-label">
              Select Category
            </label>
            <select
              id="categorySelect"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Choose...</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="sql">SQL</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Start Quiz
          </button>
        </form>
      </div>
    );
  }

  // If questions are empty or undefined (shouldn't happen but safe check)
  if (!questions || questions.length === 0) {
    return (
      <div className="container mt-5">
        <h2>No questions available for the selected category.</h2>
        <button className="btn btn-secondary" onClick={() => setStarted(false)}>
          Go Back
        </button>
      </div>
    );
  }

  // Quiz in progress UI
  const currentQ = questions[currentQuestion];

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow bg-dark text-white rounded">
        <h5>
          Hello, <strong>{name}</strong>! Good luck on the{" "}
          <em>{category.toUpperCase()}</em> quiz!
        </h5>

        <h4 className="mt-4">{currentQ.question}</h4>

        <div className="progress mb-3" style={{ height: "20px" }}>
          <div
            className="progress-bar progress-bar-striped progress-bar-animated bg-info"
            role="progressbar"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          >
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>

        <div className={`alert text-center ${timeLeft <= 5 ? "alert-danger" : "alert-info"}`}>
          ⏳ Time Left: {timeLeft} sec
        </div>

        {currentQ.options.map((option, idx) => {
          let className = "p-3 mb-3 rounded";

          if (showAnswer) {
            if (option === currentQ.answer) {
              className += " bg-success text-white";
            } else if (option === myAnswer) {
              className += " bg-danger text-white";
            } else {
              className += " bg-secondary bg-opacity-25";
            }
          } else {
            className += myAnswer === option ? " bg-primary text-white" : " bg-light text-dark";
          }

          return (
            <div
              key={idx}
              className={className}
              style={{ cursor: showAnswer ? "default" : "pointer" }}
              onClick={() => !showAnswer && checkAnswer(option)}
            >
              {option}
            </div>
          );
        })}

        <button className="btn btn-outline-info mt-3" disabled={!showAnswer} onClick={handleNext}>
          {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question"}
        </button>
      </div>
    </div>
  );
}
