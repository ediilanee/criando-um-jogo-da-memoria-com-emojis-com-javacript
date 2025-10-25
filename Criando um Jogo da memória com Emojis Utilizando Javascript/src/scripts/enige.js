const emoji = [
  "🎀", "🎀",
  "💖", "💖",
  "🍓", "🍓",
  "🐰", "🐰",
  "🌸", "🌸",
  "🐼", "🐼"
];

let openCards = [];
let shuffleemojis = emoji.sort(() => 0.5 - Math.random());

for (let i = 0; i < shuffleemojis.length; i++) {
  let box = document.createElement("div");
  box.className = "item";
  box.innerHTML = shuffleemojis[i];
  box.onclick = handleClick;
  document.querySelector(".game").appendChild(box);
}

function handleClick() {
  if (openCards.length < 2 && !this.classList.contains("boxOpen")) {
    this.classList.add("boxOpen");
    openCards.push(this);
  }

  if (openCards.length === 2) {
    setTimeout(checkMatch, 400);
  }
}

function checkMatch() {
  if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards.forEach(card => card.classList.add("matched"));
  } else {
    openCards.forEach(card => card.classList.remove("boxOpen"));
  }
  openCards = [];
}