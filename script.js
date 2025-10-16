const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
const particles = [];

// Imposta dimensioni del canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Classe per le particelle dei fuochi
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 6 - 3;
    this.speedY = Math.random() * 6 - 3;
    this.life = 100;
    this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life -= 2;
    this.size *= 0.96;
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.life / 100;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Animazione continua
function animate() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // sfondo leggermente trasparente per effetto scia
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle, index) => {
    particle.update();
    particle.draw();
    if (particle.life <= 0) {
      particles.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}

// Fuochi d'artificio al click del bottone
const bottoneFuochi = document.getElementById("btnFuochi");
bottoneFuochi.addEventListener("click", (e) => {
  canvas.style.display = 'block'; // mostra il canvas al click

  const rect = e.target.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  for (let i = 0; i < 100; i++) {
    particles.push(new Particle(x, y));
  }
});

animate();
