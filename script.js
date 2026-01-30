let score = 0;


const gameArea = document.getElementById("game-area");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startGame);

function startGame() {
  gameArea.innerHTML = "";
  createPlayer();
  createTarget();
}

/*--------------------------------------------------------/*/

let player;

function createPlayer() {
  player = document.createElement("div");
  player.style.width = "40px";
  player.style.height = "40px";
  player.style.background = "red";
  player.style.position = "absolute";
  player.style.left = "180px";
  player.style.top = "180px";

  gameArea.appendChild(player);
}

/*--------------------------------------------------------/*/

let x = 180;
let y = 180;
const speed = 10;

document.addEventListener("keydown", movePlayer);

function movePlayer(e) {

  if (!player) return;

  if (e.key === "ArrowUp") y -= speed;
  if (e.key === "ArrowDown") y += speed;
  if (e.key === "ArrowLeft") x -= speed;
  if (e.key === "ArrowRight") x += speed;

  player.style.left = x + "px";
  player.style.top = y + "px";
}
/*--------------------------------------------------------/*/

let target;

function createTarget() {
  target = document.createElement("div");
  target.style.width = "30px";
  target.style.height = "30px";
  target.style.background = "yellow";
  target.style.position = "absolute";

  moveTarget();

  gameArea.appendChild(target);
}

function moveTarget() {
  const max = 370;

  target.style.left = Math.random() * max + "px";
  target.style.top = Math.random() * max + "px";
}

 /*--------------------------------------------------------/*/


function checkCollision() {
  const p = player.getBoundingClientRect();
  const t = target.getBoundingClientRect();

  if (
    p.left < t.right &&
    p.right > t.left &&
    p.top < t.bottom &&
    p.bottom > t.top
  ) {
    moveTarget();
  }
}

setInterval(checkCollision, 50);















