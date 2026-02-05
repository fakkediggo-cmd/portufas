
document.addEventListener("DOMContentLoaded", () => {

  // Seleciona apenas elementos visuais
  const elementsToReveal = document.querySelectorAll(
    'section, aside, footer,.main, .grid-card, .contac-card, .assunt-item, header, h2, h3, p, img'
  );

  // Adiciona a classe reveal
  elementsToReveal.forEach(el => el.classList.add('reveal'));

  // IntersectionObserver
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target); // anima só uma vez
      }
    });
  }, { threshold: 0.15 });

  // Observa todos
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  });



const thumbs = document.querySelectorAll(".thumb");
const modal = document.getElementById("modal");
const iframe = document.getElementById("videoFrame");
const fechar = document.querySelector(".fechar");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {
    const videoId = thumb.dataset.video;

    iframe.src =
      `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}`;

    modal.style.display = "flex";
  });
});

fechar.addEventListener("click", () => {
  modal.style.display = "none";
  iframe.src = ""; // para o vídeo
});
