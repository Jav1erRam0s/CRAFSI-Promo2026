
// 0. Lectura de bodys
const bodyPage = document.getElementById("body-page");
const bodyWait = document.getElementById("body-wait");

// 1. Establecer la hora objetivo a las 23:00:00 de hoy
const fechaObjetivo = new Date();
fechaObjetivo.setFullYear(2026, 10, 27)
fechaObjetivo.setHours(24, 0, 0, 0);

const divContador = document.getElementById("contador");

function actualizarCuentaRegresiva() {

  console.log('ACTUALIZAR');
  const ahora = new Date();
  const diferencia = fechaObjetivo - ahora;

  console.log(diferencia);
  // Si ya pasaron las 23:00 hs de hoy
  if (diferencia <= 0) {
    bodyWait.style.display = "none";
    bodyPage.classList.remove("d-none");
    bodyPage.style.display = "inline";
    clearInterval(intervalo);
    return;
  }

  // Convertir la diferencia en milisegundos a horas, minutos y segundos
  const horas = Math.floor(diferencia / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  // Formatear números para incluir 0 a la izquierda (ej. "09" en vez de "9")
  const hStr = String(horas).padStart(2, '0');
  const mStr = String(minutos).padStart(2, '0');
  const sStr = String(segundos).padStart(2, '0');

  // Actualizar el HTML
  divContador.textContent = `${hStr}:${mStr}:${sStr}`;
}

// Ejecutar inmediatamente al cargar y luego cada 1 segundo (1000 ms)
//actualizarCuentaRegresiva();
const intervalo = setInterval(actualizarCuentaRegresiva, 1000);


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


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