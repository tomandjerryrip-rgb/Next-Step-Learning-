function submitQuiz() {
  let score = 0;
  let total = 3;

  let q1 = document.querySelector('input[name="q1"]:checked');
  let q2 = document.querySelector('input[name="q2"]:checked');
  let q3 = document.querySelector('input[name="q3"]:checked');

  if (!q1 || !q2 || !q3) {
    alert("Please answer all questions");
    return;
  }

  score += parseInt(q1.value);
  score += parseInt(q2.value);
  score += parseInt(q3.value);

  document.getElementById("result").innerHTML =
    "You scored " + score + " out of " + total;

  localStorage.setItem("quizScore", score);

  if (score >= 2) {
    window.location.href = "certificate.html";
  }
}
function submitQuiz(){alert('Quiz Submitted');}