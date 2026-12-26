// Edit the messages here: [title, message]
const letters = [
  ["My dear Melinna", "Happy 18th birthday! I made you this little book, one page for each year of you."],
  ["Your debut", "Tonight you bloom in front of everyone who loves you. Enjoy every second of it."],
  ["Eighteen", "Eighteen candles, eighteen roses, and endless reasons to celebrate you."],
  ["Your smile", "Your smile makes an ordinary day feel lighter. Please keep wearing it."],
  ["Your heart", "You have a kind heart. I hope the world is just as gentle with it."],
  ["How far you’ve come", "You’ve grown through so much, and you did it beautifully. I’m proud of you."],
  ["Your dreams", "Dream as big as you like. None of it is too much for you."],
  ["Be brave", "When something scares you but matters to you, take the small first step."],
  ["On hard days", "It’s okay to rest and cry. Flowers don’t bloom all year, and you don’t have to either."],
  ["Your worth", "You never need to shrink yourself to be loved."],
  ["Your laugh", "I hope this year gives you the kind of laughter that hurts your stomach."],
  ["Good people", "May you always be surrounded by people who choose you and cheer for you."],
  ["New doors", "Adulthood has many doors. Open them at your own pace."],
  ["Mistakes", "You’ll make some, and that’s fine. They’re only part of learning who you are."],
  ["My wish", "I wish you good health, a peaceful mind and a life that feels like your own."],
  ["A promise", "Whenever you need someone to listen, you can count on me."],
  ["Thank you", "Thank you for being you. My life is sweeter because you’re in it."],
  ["Happy debut", "Shine tonight and always, Melinna. Happy 18th birthday!<br><br>With all my love,<br>Jae"]
];

function flower(cls, color) {
  let petals = "";
  for (let a = 0; a < 360; a += 60) {
    petals += `<ellipse cx="50" cy="24" rx="17" ry="24" fill="${color}" transform="rotate(${a} 50 50)"/>`;
  }
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${petals}<circle cx="50" cy="50" r="13" fill="#f4c65d"/></svg>`;
}

const flowers =
  flower("flower f1", "#f48fb4") + flower("flower f2", "#f9c0d4") +
  flower("flower f3", "#e86a9a") + flower("flower f4", "#f7a8c4");

const book = document.getElementById("book");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const count = document.getElementById("count");

const contents = [`<h1>Melinna<br>at eighteen</h1><p>A letter from Jae</p>`]
  .concat(letters.map(([title, text], i) =>
    `<h2>${title}</h2><p>${text}</p><span class="number">${i + 1} of 18</span>`));

const pages = contents.map((html, i) => {
  const page = document.createElement("section");
  page.className = i === 0 ? "page cover" : "page";
  page.innerHTML = flowers + html;
  page.style.zIndex = contents.length - i;
  page.onclick = () => go(1);
  book.appendChild(page);
  return page;
});

let current = 0;

function go(step) {
  current = Math.max(0, Math.min(pages.length - 1, current + step));
  pages.forEach((page, i) => {
    page.classList.toggle("turned", i < current);
    page.setAttribute("aria-hidden", i !== current);
  });
  prev.disabled = current === 0;
  next.disabled = current === pages.length - 1;
  next.textContent = current === 0 ? "Open" : "Next";
  count.textContent = current === 0 ? "Cover" : `Page ${current}`;
}

prev.onclick = () => go(-1);
next.onclick = () => go(1);
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});
go(0);

// Music
const song = document.getElementById("song");
const play = document.getElementById("play");
const status = document.getElementById("status");
const defaultSong = "./Bruno Mars - Just The Way You Are (Lyrics).mp3";

song.src = defaultSong;

function start() {
  if (!song.src) {
    status.textContent = "Choose a song to add one.";
    return;
  }
  song.play().catch(() => {
    status.textContent = "Tap “Play song” to start the music.";
  });
}
play.onclick = () => (song.paused ? start() : song.pause());
song.onplay = () => { play.textContent = "Pause song"; status.textContent = ""; };
song.onpause = () => { play.textContent = "Play song"; };
document.getElementById("file").onchange = e => {
  const file = e.target.files[0];
  if (!file) return;
  if (song.src && song.src.startsWith("blob:")) URL.revokeObjectURL(song.src);
  song.src = URL.createObjectURL(file);
  start();
};

const startOnFirstInteraction = event => {
  if (event.target.closest("#play, #file")) return;
  if (song.paused) start();
  document.removeEventListener("pointerdown", startOnFirstInteraction);
  document.removeEventListener("keydown", startOnFirstInteraction);
};
document.addEventListener("pointerdown", startOnFirstInteraction);
document.addEventListener("keydown", startOnFirstInteraction);

// Falling petals
for (let i = 0; i < 12; i++) {
  document.body.insertAdjacentHTML("beforeend", flower("fall", i % 2 ? "#fff0f5" : "#f48fb4"));
  const petal = document.body.lastElementChild;
  petal.style.left = Math.random() * 95 + "vw";
  petal.style.animationDuration = 8 + Math.random() * 8 + "s";
  petal.style.animationDelay = -Math.random() * 12 + "s";
}
