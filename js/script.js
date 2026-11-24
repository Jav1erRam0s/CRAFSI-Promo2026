const botones = document.getElementsByClassName('btn-play');
const audio = document.getElementById('miAudio');

// 2. Como getElementsByClassName devuelve una lista (HTMLCollection),
// la recorremos para asignarle el evento a cada botón
for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener('click', () => {
    // Reiniciamos el audio al principio por si ya estaba reproduciéndose
    // audio.currentTime = 0;
    audio.play();
    });
}


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


document.addEventListener('DOMContentLoaded', () => {
  const carouselEl = document.getElementById('carousel-documental');
  const firstImg = document.getElementById('first-img');
  const items = carouselEl.querySelectorAll('.carousel-item');

  if (!carouselEl || !firstImg || items.length < 2) return;

  const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
    interval: false,
    wrap: false
  });

  let timerId = null;

  firstImg.addEventListener('click', () => {
    if (timerId) return; // Evita duplicar intervalos si hacen varios clics

    audio.play();

    timerId = setInterval(() => {
      const activeIndex = Array.from(items).findIndex((el) => el.classList.contains('active'));

      if (activeIndex < items.length - 1) {
        carousel.next();
      } else {
        clearInterval(timerId);
        timerId = null;
      }
    }, 3100);
  });
});