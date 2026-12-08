// Type her name between the quotes, for example "Asha"
const HER_NAME = "";
if (HER_NAME) document.getElementById("name").textContent = ", " + HER_NAME;

const box = document.getElementById("candles");
const status = document.getElementById("status");
let lit = 21;

for (let i = 1; i <= 21; i++) {
  const c = document.createElement("button");
  c.className = "candle";
  c.setAttribute("aria-label", "Blow out candle " + i);
  c.onclick = () => blow(c);
  box.appendChild(c);
}

function blow(c) {
  if (c.classList.contains("out")) return;
  c.classList.add("out");
  lit--;
  status.textContent = lit ? lit + " to go" : "Happy 21st! May your wish come true.";
  if (!lit) celebrate();
}

document.getElementById("all").onclick = () => box.querySelectorAll(".candle").forEach(blow);

function celebrate() {
  const colors = ["#f5c542", "#24483f", "#e8919f", "#ffffff"];
  for (let i = 0; i < 120; i++) {
    const p = document.createElement("i");
    p.className = "confetti";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[i % 4];
    p.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}
