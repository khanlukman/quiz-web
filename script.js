function startQuiz() {
  window.location.href = "category.html"; // redirect to category page
}
function goToQuiz(category) {
  // For now, redirect with query parameter
  window.location.href = `quiz.html?category=${category}`;
}



// Generate floating particles
const particleContainer = document.getElementById("particles");
const colors = ["#00e6ac", "#00c8ff", "#ff6ec7", "#ffffff", "#80ffea"];

for (let i = 0; i < 85; i++) {
  const p = document.createElement("div");
  p.classList.add("particle");

  // Random size
  const size = Math.random() * 10 + 4;
  p.style.width = `${size}px`;
  p.style.height = `${size}px`;

  // Random position
  p.style.left = `${Math.random() * 100}vw`;

  // Random color + glow
  const color = colors[Math.floor(Math.random() * colors.length)];
  p.style.background = color;
  p.style.boxShadow = `0 0 ${Math.random() * 12 + 6}px ${color}`;

  // Random speed + delay
  p.style.animationDuration = `${Math.random() * 12 + 6}s`;
  p.style.animationDelay = `${Math.random() * 8}s`;

  particleContainer.appendChild(p);
}

