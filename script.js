
document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTOS
  const discoverButton = document.getElementById("discoverButton");
  const musicButton = document.getElementById("musicButton");
  const music = document.getElementById("backgroundMusic");
  const musicIcon = document.getElementById("musicIcon");
  const musicText = document.getElementById("musicText");
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");

  // NAVEGACIÓN DE LA PORTADA
  discoverButton.addEventListener("click", () => {
    document.getElementById("introduccion").scrollIntoView({
      behavior: "smooth"
    });
  });

  // MÚSICA
  let musicPlaying = false;

  musicButton.addEventListener("click", async () => {

    if (!musicPlaying) {
      try {
        await music.play();

        musicPlaying = true;
        musicIcon.textContent = "♫";
        musicText.textContent = "Pausar";

      } catch (error) {
        musicText.textContent = "No disponible";
      }

    } else {
      music.pause();

      musicPlaying = false;
      musicIcon.textContent = "♫";
      musicText.textContent = "Música";
    }

  });

  // PARTÍCULAS DORADAS
  let width;
  let height;
  let particles = [];

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    createParticles();
  }

  function createParticles() {

    particles = [];

    const total = Math.min(
      65,
      Math.floor(width / 15)
    );

    for (let i = 0; i < total; i++) {

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.4,
        speed: Math.random() * 0.35 + 0.12,
        opacity: Math.random() * 0.55 + 0.15,
        phase: Math.random() * Math.PI * 2
      });

    }
  }

  function animateParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {

      particle.y -= particle.speed;
      particle.phase += 0.015;

      if (particle.y < -5) {
        particle.y = height + 5;
        particle.x = Math.random() * width;
      }

      const glow =
        particle.opacity *
        (0.65 + Math.sin(particle.phase) * 0.35);

      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(218, 184, 119, ${glow})`;

      ctx.shadowBlur = 12;
      ctx.shadowColor = "rgba(218, 184, 119, 0.5)";

      ctx.fill();

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  animateParticles();

  window.addEventListener("resize", resizeCanvas);

});
