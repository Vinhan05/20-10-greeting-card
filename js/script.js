const canvas = document.getElementById("flowerCanvas");
const ctx = canvas.getContext("2d");
const music = document.getElementById("bgMusic");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const themes = [
  {
    name: "Trái tim ❤️",
    bg: "assets/img/theme1.jpg",
    music: "assets/music/theme1.mp3",
    color: "#fff",
    particle: "❤️"
  },
  {
    name: "Hoa 🌸",
    bg: "assets/img/theme2.jpg",
    music: "assets/music/theme2.mp3",
    color: "#000",
    particle: "🌸"
  },
  {
    name: "Sao ⭐",
    bg: "assets/img/theme3.jpg",
    music: "assets/music/theme3.mp3",
    color: "#f9f9f9",
    particle: "⭐"
  },
  {
    name: "Tuyết ❄️",
    bg: "assets/img/theme4.jpg",
    music: "assets/music/theme4.mp3",
    color: "#002233",
    particle: "❄️"
  },
  {
    name: "Bong bóng 🎈",
    bg: "assets/img/theme5.jpg",
    music: "assets/music/theme5.mp3",
    color: "#333",
    particle: "🎈"
  }
];

let currentTheme = 0;

const particleContainer = document.createElement("div");
particleContainer.className = "particles";
document.body.appendChild(particleContainer);

function generateParticles(icon) {
  particleContainer.innerHTML = "";
  for (let i = 0; i < 40; i++) {
    const el = document.createElement("span");
    el.className = "particle";
    el.innerText = icon;
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDelay = Math.random() * 5 + "s";
    el.style.fontSize = Math.random() * 24 + 16 + "px";
    particleContainer.appendChild(el);
  }
}

function applyTheme(theme) {
  document.body.style.background = `url('${theme.bg}') no-repeat center center fixed`;
  document.body.style.backgroundSize = "cover";
  document.body.style.color = theme.color;
  music.src = theme.music;
  music.play();
  generateParticles(theme.particle);
}

function autoCycleThemes() {
  applyTheme(themes[currentTheme]);
  currentTheme = (currentTheme + 1) % themes.length;
  setTimeout(autoCycleThemes, 10000);
}

autoCycleThemes();

// Xem thư chúc mừng
const letterBtn = document.getElementById("openLetterBtn");
const modal = document.getElementById("letterModal");
const closeBtn = document.querySelector(".close-btn");

letterBtn.addEventListener("click", () => {
  modal.style.display = "block";
  startTypingEffect();
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
});

// Hiệu ứng viết thư
function startTypingEffect() {
  const text = `
Nhân ngày Phụ nữ Việt Nam 20/10,
xin gửi đến bạn những lời chúc ngọt ngào và tốt đẹp nhất!
Chúc bạn luôn xinh đẹp, rạng rỡ, hạnh phúc và thành công trong cuộc sống. 💐

Hãy luôn là bông hoa tỏa hương ngát giữa cuộc đời này! 💖
  `;
  const modalText = modal.querySelector("p");
  modalText.innerHTML = "";
  let index = 0;

  function typeChar() {
    if (index < text.length) {
      const char = text[index] === "\n" ? "<br/>" : text[index];
      modalText.innerHTML += char;
      index++;
      setTimeout(typeChar, 30);
    }
  }

  typeChar();
}

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
