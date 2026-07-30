const submitBtn = document.getElementById("submitBtn");
const resultCard = document.getElementById("resultCard");
const scoreText = document.getElementById("scoreText");
const feedbackText = document.getElementById("feedbackText");

submitBtn.addEventListener("click", () => {
  const questions = document.querySelectorAll(".question");
  let score = 0;
  let unanswered = false;

  // Check if all questions are answered
  questions.forEach((q, index) => {
    const name = `q${index + 1}`;
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    if (!checked) {
      unanswered = true;
    }
  });

  if (unanswered) {
    alert("⚠️ Please answer all questions before submitting!");
    return;
  }

  // Calculate score
  questions.forEach((q, index) => {
    const correct = q.getAttribute("data-answer");
    const name = `q${index + 1}`;
    const checked = document.querySelector(`input[name="${name}"]:checked`);
    
    if (checked && checked.value === correct) {
      score++;
      q.style.border = "2px solid #4fd1c5";
      q.style.background = "rgba(79, 209, 197, 0.15)";
    } else {
      q.style.border = "2px solid #ef4444";
      q.style.background = "rgba(239, 68, 68, 0.15)";
    }
  });

  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  scoreText.textContent = `You got ${score} out of ${total} correct (${percent}%)`;

  if (percent === 100) {
    feedbackText.textContent = "🏆 Excellent! You're a Math Genius!";
  } else if (percent >= 80) {
    feedbackText.textContent = "🌟 Great job! Very strong concepts!";
  } else if (percent >= 60) {
    feedbackText.textContent = "👍 Good job! But revise the wrong ones.";
  } else if (percent >= 40) {
    feedbackText.textContent = "📚 Keep practicing. Focus on basics.";
  } else {
    feedbackText.textContent = "💪 Don't give up! Try again after revision.";
  }

  resultCard.hidden = false;
  submitBtn.style.display = "none";
  
  // Scroll to result
  resultCard.scrollIntoView({ behavior: "smooth" });
});