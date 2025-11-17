const gallery = document.getElementById("gallery");
const scoreboard = document.getElementById("score");
let score = 0;

window.onload = () => createTarget(15, [0, 0]);

// Create target
const handleTargetClick = (target, prevCoords) => {
  incrementScore();
  gallery.removeChild(target);
  createTarget(1, prevCoords);
}

const createTarget = (numTargets, prevCoords) => {
  for(i = 0; i < numTargets; i++) {
    const coords = getCoordinates();
    const target = document.createElement("button");
    target.className = "target";

    // Ensures no duplicate coordinates
    if(prevCoords === coords) {
      coords = getCoordinates();
      prevCoords = coords;
    }

    target.style.gridRow = coords[1];
    target.style.gridColumn = coords[0];
    target.onclick = () => handleTargetClick(target, prevCoords);
    gallery.appendChild(target);
  }
}

const getCoordinates = () => {
  const x = Math.floor(Math.random() * 15) + 1;
  const y = Math.floor(Math.random() * 9) + 1;

  return [x, y];
}

const incrementScore = () => {
  score++;
  scoreboard.innerHTML = `${score}`;
}