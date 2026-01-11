// =====================
// Variables globales
// =====================
var totalIntentos = 0;
var totalAciertos = 0;
var segundosTranscurridos = 0;
var intervaloReloj = null;

// =====================
// Navegación
// =====================
function cambiarVista(idVista) {
  var vistas = document.querySelectorAll('.vista');
  for (var i = 0; i < vistas.length; i++) {
    vistas[i].classList.remove('activa');
  }
  var objetivo = document.getElementById(idVista);
  if (objetivo) {
    objetivo.classList.add('activa');
  }
}

function prepararBotonesNavegacion() {
  var botones = document.querySelectorAll('[data-ir]');
  for (var i = 0; i < botones.length; i++) {
    botones[i].addEventListener('click', function() {
      var destino = this.getAttribute('data-ir');
      if (destino) {
        cambiarVista(destino);
      }
    });
  }
}

// =====================
// Reloj
// =====================
function formatoTiempo(totalSegundos) {
  var min = Math.floor(totalSegundos / 60);
  var seg = totalSegundos % 60;
  var minTxt = (min < 10 ? "0" : "") + min;
  var segTxt = (seg < 10 ? "0" : "") + seg;
  return minTxt + ":" + segTxt;
}

function iniciarReloj() {
  var spanTiempo = document.getElementById('tiempo');
  if (!spanTiempo) return;
  intervaloReloj = window.setInterval(function() {
    segundosTranscurridos += 1;
    spanTiempo.textContent = formatoTiempo(segundosTranscurridos);
  }, 1000);
}

// =====================
// Aciertos
// =====================
function actualizarAciertos() {
  var spanAciertos = document.getElementById('aciertos');
  if (!spanAciertos) return;
  if (totalIntentos === 0) {
    spanAciertos.textContent = "--";
  } else {
    var pct = Math.round((totalAciertos / totalIntentos) * 100);
    spanAciertos.textContent = pct;
  }
}

function inicializarAciertos() {
  totalIntentos = 0;
  totalAciertos = 0;
  actualizarAciertos();
}

// ===============================
// Actividad 3.º-1: Detective de instructivos
// ===============================
var tarjetasAct31 = [
  {
    id: "A",
    tipo: "narrativo",
    titulo: "Texto A",
    texto: "Ayer fuimos al parque con mi familia. Jugamos, comimos palomitas y al final vimos la puesta de sol. Fue un día muy divertido."
  },
  {
    id: "B",
    tipo: "instructivo",
    titulo: "Texto B",
    texto: "Para jugar a la cuerda: 1) Toma la cuerda por los extremos. 2) Colócate frente a tu compañero. 3) Mueve la cuerda de un lado a otro. 4) Salta sin tocar la cuerda."
  },
  {
    id: "C",
    tipo: "descriptivo",
    titulo: "Texto C",
    texto: "La pelota es redonda, de color rojo brillante y tiene estrellas azules dibujadas. Es suave al tocarla y rebota muy alto cuando la lanzas."
  }
];

var ordenActualAct31 = [];
var bloqueoVerificarAct31 = false;

function mezclarTarjetasAct31() {
  ordenActualAct31 = tarjetasAct31.slice(0);
  for (var i = ordenActualAct31.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = ordenActualAct31[i];
    ordenActualAct31[i] = ordenActualAct31[j];
    ordenActualAct31[j] = temp;
  }
}

function renderizarTarjetasAct31() {
  var contenedor = document.getElementById('opciones-3-1');
  if (!contenedor) return;
  contenedor.innerHTML = "";
  for (var i = 0; i < ordenActualAct31.length; i++) {
    var item = ordenActualAct31[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-texto';
    tarjeta.setAttribute('data-id', item.id);
    tarjeta.setAttribute('data-tipo', item.tipo);

    var idRadio = 'opcion-3-1-' + i;

    var html = '';
    html += '<label style="display:flex;align-items:flex-start;gap:6px;cursor:pointer;">';
    html += '<input type="radio" name="opcion-3-1" value="' + item.id + '" id="' + idRadio + '">';
    html += '<div>';
    html += '<h3>' + item.titulo + '</h3>';
    html += '<p>' + item.texto + '</p>';
    html += '</div></label>';

    tarjeta.innerHTML = html;

    tarjeta.addEventListener('click', function() {
      var radio = this.querySelector('input[type="radio"]');
      if (radio) {
        radio.checked = true;
      }
    });

    contenedor.appendChild(tarjeta);
  }
}

function limpiarEstilosAct31() {
  var tarjetas = document.querySelectorAll('#opciones-3-1 .tarjeta-texto');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('tarjeta-correcta');
    tarjetas[i].classList.remove('tarjeta-incorrecta');
  }
}

function obtenerSeleccionAct31() {
  var radios = document.querySelectorAll('input[name="opcion-3-1"]');
  var seleccion = null;
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      seleccion = radios[i].value;
    }
  }
  return seleccion;
}

function mostrarRetroAct31(mensaje, tipo) {
  var retro = document.getElementById('retro-3-1');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function prepararManejadoresAct31() {
  var btnVerificar = document.getElementById('btn-verificar-3-1');
  var btnRespuesta = document.getElementById('btn-respuesta-3-1');
  var btnNuevos = document.getElementById('btn-nuevos-3-1');

  if (btnVerificar) {
    btnVerificar.addEventListener('click', function() {
      if (bloqueoVerificarAct31) {
        mostrarRetroAct31('Primero da clic en "Nuevos valores / Intentar" para volver a intentarlo.', 'alerta');
        return;
      }
      var seleccion = obtenerSeleccionAct31();
      if (!seleccion) {
        mostrarRetroAct31('Primero selecciona un texto.', 'alerta');
        return;
      }
      limpiarEstilosAct31();
      var tarjetas = document.querySelectorAll('#opciones-3-1 .tarjeta-texto');
      var esCorrecto = false;
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var id = t.getAttribute('data-id');
        var tipo = t.getAttribute('data-tipo');
        if (id === seleccion) {
          if (tipo === 'instructivo') {
            t.classList.add('tarjeta-correcta');
            esCorrecto = true;
          } else {
            t.classList.add('tarjeta-incorrecta');
          }
        }
      }
      totalIntentos += 1;
      if (esCorrecto) {
        totalAciertos += 1;
        mostrarRetroAct31('¡Muy bien! Ese texto es un instructivo porque explica pasos para hacer algo.', 'ok');
      } else {
        mostrarRetroAct31('Ese texto no es un instructivo. Observa si tiene pasos y da instrucciones para hacer algo.', 'error');
      }
      actualizarAciertos();
    });
  }

  if (btnRespuesta) {
    btnRespuesta.addEventListener('click', function() {
      limpiarEstilosAct31();
      var tarjetas = document.querySelectorAll('#opciones-3-1 .tarjeta-texto');
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var tipo = t.getAttribute('data-tipo');
        if (tipo === 'instructivo') {
          t.classList.add('tarjeta-correcta');
        }
      }
      mostrarRetroAct31('Este es el texto instructivo. Observa que usa pasos y verbos que indican acciones.', 'ok');
      bloqueoVerificarAct31 = true;
    });
  }

  if (btnNuevos) {
    btnNuevos.addEventListener('click', function() {
      mezclarTarjetasAct31();
      renderizarTarjetasAct31();
      limpiarEstilosAct31();
      mostrarRetroAct31('Elige nuevamente el texto que sea un instructivo.', 'alerta');
      bloqueoVerificarAct31 = false;
    });
  }
}

function prepararActividad31() {
  mezclarTarjetasAct31();
  renderizarTarjetasAct31();
  limpiarEstilosAct31();
  mostrarRetroAct31('Elige el texto que sea un instructivo.', 'alerta');
  bloqueoVerificarAct31 = false;
  prepararManejadoresAct31();
}

// ===============================
// Actividad 3.º-2: Une el dibujo con el paso correcto
// ===============================
var dibujosAct32 = [
  {
    id: "d1",
    pasoCorrecto: 1,
    etiqueta: "Dibujo 1",
    descripcion: "Niño abriendo la llave y mojándose las manos.",
    img: "img/icon_lavar_1.png"
  },
  {
    id: "d2",
    pasoCorrecto: 2,
    etiqueta: "Dibujo 2",
    descripcion: "Niño tallando sus manos con jabón.",
    img: "img/icon_lavar_2.png"
  },
  {
    id: "d3",
    pasoCorrecto: 3,
    etiqueta: "Dibujo 3",
    descripcion: "Niño enjuagando las manos con agua.",
    img: "img/icon_lavar_3.png"
  },
  {
    id: "d4",
    pasoCorrecto: 4,
    etiqueta: "Dibujo 4",
    descripcion: "Niño secándose las manos con una toalla.",
    img: "img/icon_lavar_4.png"
  }
];

var ordenActualAct32 = [];
var bloqueoVerificarAct32 = false;

function mezclarDibujosAct32() {
  ordenActualAct32 = dibujosAct32.slice(0);
  for (var i = ordenActualAct32.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = ordenActualAct32[i];
    ordenActualAct32[i] = ordenActualAct32[j];
    ordenActualAct32[j] = temp;
  }
}

function renderizarDibujosAct32() {
  var cont = document.getElementById('dibus-3-2');
  if (!cont) return;
  cont.innerHTML = "";
  for (var i = 0; i < ordenActualAct32.length; i++) {
    var item = ordenActualAct32[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-dibujo';
    tarjeta.setAttribute('data-id', item.id);
    tarjeta.setAttribute('data-correcto', String(item.pasoCorrecto));

    var html = "";
    html += '<div class="dibujo-falso">';
    if (item.img) {
      html += '<img src="' + item.img + '" alt="' + item.etiqueta + '">';
    } else {
      html += item.etiqueta;
    }
    html += '</div>';
    html += '<p class="descripcion-dibujo">' + item.descripcion + '</p>';
    html += '<label>Paso correcto: ';
    html += '<select class="select-paso-3-2">';
    html += '<option value="">--</option>';
    html += '<option value="1">1</option>';
    html += '<option value="2">2</option>';
    html += '<option value="3">3</option>';
    html += '<option value="4">4</option>';
    html += '</select></label>';

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
  configurarSelectsAct32();
}

function limpiarEstilosAct32() {
  var tarjetas = document.querySelectorAll('#dibus-3-2 .tarjeta-dibujo');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('tarjeta-bien');
    tarjetas[i].classList.remove('tarjeta-mal');
  }
}

function mostrarRetroAct32(mensaje, tipo) {
  var retro = document.getElementById('retro-3-2');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function actualizarOpcionesAct32() {
  var selects = document.querySelectorAll('.select-paso-3-2');
  var usados = {};
  for (var i = 0; i < selects.length; i++) {
    var v = selects[i].value;
    if (v) {
      usados[v] = true;
    }
  }
  for (var j = 0; j < selects.length; j++) {
    var sel = selects[j];
    var valorActual = sel.value;
    var opciones = sel.options;
    for (var k = 0; k < opciones.length; k++) {
      var opt = opciones[k];
      if (opt.value === "") {
        opt.disabled = false;
        continue;
      }
      if (opt.value === valorActual) {
        opt.disabled = false;
      } else {
        opt.disabled = !!usados[opt.value];
      }
    }
  }
}

function configurarSelectsAct32() {
  var selects = document.querySelectorAll('.select-paso-3-2');
  for (var i = 0; i < selects.length; i++) {
    selects[i].addEventListener('change', function() {
      actualizarOpcionesAct32();
    });
  }
  actualizarOpcionesAct32();
}

function prepararManejadoresAct32() {
  var btnVerificar = document.getElementById('btn-verificar-3-2');
  var btnRespuesta = document.getElementById('btn-respuesta-3-2');
  var btnNuevos = document.getElementById('btn-nuevos-3-2');

  if (btnVerificar) {
    btnVerificar.addEventListener('click', function() {
      if (bloqueoVerificarAct32) {
        mostrarRetroAct32('Primero da clic en "Nuevos valores / Intentar" para volver a intentarlo.', 'alerta');
        return;
      }
      var tarjetas = document.querySelectorAll('#dibus-3-2 .tarjeta-dibujo');
      if (!tarjetas.length) return;

      var todoLleno = true;
      limpiarEstilosAct32();
      var aciertosLocales = 0;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var sel = t.querySelector('.select-paso-3-2');
        var elegido = sel ? sel.value : "";
        if (!elegido) {
          todoLleno = false;
        }
      }
      if (!todoLleno) {
        mostrarRetroAct32('Te faltan pasos por asignar. Revisa que todos los dibujos tengan número.', 'alerta');
        return;
      }

      for (var j = 0; j < tarjetas.length; j++) {
        var tj = tarjetas[j];
        var correctoJ = tj.getAttribute('data-correcto');
        var selJ = tj.querySelector('.select-paso-3-2');
        var elegidoJ = selJ ? selJ.value : "";
        if (elegidoJ === correctoJ) {
          tj.classList.add('tarjeta-bien');
          aciertosLocales += 1;
        } else {
          tj.classList.add('tarjeta-mal');
        }
      }

      totalIntentos += 1;
      if (aciertosLocales === tarjetas.length) {
        totalAciertos += 1;
        mostrarRetroAct32('¡Excelente! Todos los dibujos coinciden con el paso correcto.', 'ok');
      } else {
        mostrarRetroAct32('Algunos dibujos no coinciden con el paso. Revisa cuáles quedaron en rojo.', 'error');
      }
      actualizarAciertos();
    });
  }

  if (btnRespuesta) {
    btnRespuesta.addEventListener('click', function() {
      var tarjetas = document.querySelectorAll('#dibus-3-2 .tarjeta-dibujo');
      if (!tarjetas.length) return;
      limpiarEstilosAct32();
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var correcto = t.getAttribute('data-correcto');
        var sel = t.querySelector('.select-paso-3-2');
        if (sel) {
          sel.value = correcto;
        }
        t.classList.add('tarjeta-bien');
      }
      mostrarRetroAct32('Observa cómo cada dibujo se relaciona con el paso correcto.', 'ok');
      bloqueoVerificarAct32 = true;
    });
  }

  if (btnNuevos) {
    btnNuevos.addEventListener('click', function() {
      mezclarDibujosAct32();
      renderizarDibujosAct32();
      limpiarEstilosAct32();
      mostrarRetroAct32('Vuelve a unir cada dibujo con el paso correcto.', 'alerta');
      bloqueoVerificarAct32 = false;
    });
  }
}

function prepararActividad32() {
  mezclarDibujosAct32();
  renderizarDibujosAct32();
  limpiarEstilosAct32();
  mostrarRetroAct32('Une cada dibujo con el paso correcto usando el número del paso.', 'alerta');
  bloqueoVerificarAct32 = false;
  prepararManejadoresAct32();
}

// ===============================
// Actividad 3.º-3: Elige el verbo correcto
// ===============================
var frasesAct33 = [
  {
    id: "f1",
    textoInicio: "Primero,",
    hueco: "____ la cartulina con las tijeras.",
    opciones: ["corta", "cortar", "cortas"],
    correcta: "corta"
  },
  {
    id: "f2",
    textoInicio: "Después,",
    hueco: "____ las figuras en una hoja limpia.",
    opciones: ["pega", "pegar", "pegando"],
    correcta: "pega"
  },
  {
    id: "f3",
    textoInicio: "Antes de continuar,",
    hueco: "____ todo tu material sobre la mesa.",
    opciones: ["acomoda", "acomodar", "acomodas"],
    correcta: "acomoda"
  },
  {
    id: "f4",
    textoInicio: "Enseguida,",
    hueco: "____ la línea punteada con cuidado.",
    opciones: ["recorta", "recortar", "recortas"],
    correcta: "recorta"
  },
  {
    id: "f5",
    textoInicio: "Finalmente,",
    hueco: "____ tu trabajo al maestro.",
    opciones: ["entregar", "entrega", "entregas"],
    correcta: "entrega"
  }
];

var ordenActualAct33 = [];
var bloqueoVerificarAct33 = false;

function mezclarFrasesAct33() {
  ordenActualAct33 = frasesAct33.slice(0);
  for (var i = 0; i < ordenActualAct33.length; i++) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = ordenActualAct33[i];
    ordenActualAct33[i] = ordenActualAct33[j];
    ordenActualAct33[j] = temp;
  }
}

function renderizarFrasesAct33() {
  var cont = document.getElementById('frases-3-3');
  if (!cont) return;
  cont.innerHTML = "";
  for (var i = 0; i < ordenActualAct33.length; i++) {
    var item = ordenActualAct33[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-frase-verbo';
    tarjeta.setAttribute('data-id', item.id);
    tarjeta.setAttribute('data-correcta', item.correcta);

    var html = "";
    html += '<p><strong>' + (i + 1) + '.</strong> ' + item.textoInicio + ' ' + item.hueco + '</p>';
    html += '<label>Elige el verbo correcto: ';
    html += '<select class="select-verbo-3-3">';
    html += '<option value="">--</option>';
    for (var j = 0; j < item.opciones.length; j++) {
      var op = item.opciones[j];
      html += '<option value="' + op + '">' + op + '</option>';
    }
    html += '</select></label>';

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
}

function limpiarEstilosAct33() {
  var tarjetas = document.querySelectorAll('#frases-3-3 .tarjeta-frase-verbo');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('bien');
    tarjetas[i].classList.remove('mal');
  }
}

function mostrarRetroAct33(mensaje, tipo) {
  var retro = document.getElementById('retro-3-3');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function prepararManejadoresAct33() {
  var btnVerificar = document.getElementById('btn-verificar-3-3');
  var btnRespuesta = document.getElementById('btn-respuesta-3-3');
  var btnNuevos = document.getElementById('btn-nuevos-3-3');

  if (btnVerificar) {
    btnVerificar.addEventListener('click', function() {
      if (bloqueoVerificarAct33) {
        mostrarRetroAct33('Primero da clic en "Nuevos valores / Intentar" para volver a intentarlo.', 'alerta');
        return;
      }
      var tarjetas = document.querySelectorAll('#frases-3-3 .tarjeta-frase-verbo');
      if (!tarjetas.length) return;

      limpiarEstilosAct33();
      var todoLleno = true;
      var aciertosLocales = 0;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var sel = t.querySelector('.select-verbo-3-3');
        var elegido = sel ? sel.value : "";
        if (!elegido) {
          todoLleno = false;
        }
      }
      if (!todoLleno) {
        mostrarRetroAct33('Te falta elegir el verbo en alguna oración.', 'alerta');
        return;
      }

      for (var j = 0; j < tarjetas.length; j++) {
        var tj = tarjetas[j];
        var correctaJ = tj.getAttribute('data-correcta');
        var selJ = tj.querySelector('.select-verbo-3-3');
        var elegidoJ = selJ ? selJ.value : "";
        if (elegidoJ === correctaJ) {
          tj.classList.add('bien');
          aciertosLocales += 1;
        } else {
          tj.classList.add('mal');
        }
      }

      totalIntentos += 1;
      if (aciertosLocales === tarjetas.length) {
        totalAciertos += 1;
        mostrarRetroAct33('¡Excelente! Elegiste correctamente todos los verbos.', 'ok');
      } else {
        mostrarRetroAct33('Revisa las oraciones en rojo y piensa si el verbo da una orden o solo nombra la acción.', 'error');
      }
      actualizarAciertos();
    });
  }

  if (btnRespuesta) {
    btnRespuesta.addEventListener('click', function() {
      var tarjetas = document.querySelectorAll('#frases-3-3 .tarjeta-frase-verbo');
      if (!tarjetas.length) return;
      limpiarEstilosAct33();
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var correcta = t.getAttribute('data-correcta');
        var sel = t.querySelector('.select-verbo-3-3');
        if (sel) {
          sel.value = correcta;
        }
        t.classList.add('bien');
      }
      mostrarRetroAct33('Observa cómo los verbos correctos suenan como una instrucción clara.', 'ok');
      bloqueoVerificarAct33 = true;
    });
  }

  if (btnNuevos) {
    btnNuevos.addEventListener('click', function() {
      mezclarFrasesAct33();
      renderizarFrasesAct33();
      limpiarEstilosAct33();
      mostrarRetroAct33('Completa de nuevo las oraciones eligiendo el verbo correcto.', 'alerta');
      bloqueoVerificarAct33 = false;
    });
  }
}

function prepararActividad33() {
  mezclarFrasesAct33();
  renderizarFrasesAct33();
  limpiarEstilosAct33();
  mostrarRetroAct33('Elige el verbo que mejor complete cada instrucción.', 'alerta');
  bloqueoVerificarAct33 = false;
  prepararManejadoresAct33();
}

// ===============================
// Actividad 3.º-4: Pon los signos faltantes
// ===============================
var frasesAct34 = [
  {
    id: "s1",
    texto: "Reúne tus colores ____ toma solo los que vas a usar",
    correcto: ":"
  },
  {
    id: "s2",
    texto: "Corta las figuras ____ luego pégalas en la hoja",
    correcto: ","
  },
  {
    id: "s3",
    texto: "Necesitas estos materiales ____ tijeras, pegamento y una hoja",
    correcto: ":"
  },
  {
    id: "s4",
    texto: "Toma tu cuaderno ____ abre en la página siguiente",
    correcto: ","
  },
  {
    id: "s5",
    texto: "Recorta con cuidado ____ no te apresures",
    correcto: ";"
  }
];

var ordenActualAct34 = [];
var bloqueoVerificarAct34 = false;

function mezclarFrasesAct34() {
  ordenActualAct34 = frasesAct34.slice(0);
  for (var i = 0; i < ordenActualAct34.length; i++) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = ordenActualAct34[i];
    ordenActualAct34[i] = ordenActualAct34[j];
    ordenActualAct34[j] = temp;
  }
}

function renderizarFrasesAct34() {
  var cont = document.getElementById('frases-3-4');
  if (!cont) return;
  cont.innerHTML = "";
  for (var i = 0; i < ordenActualAct34.length; i++) {
    var item = ordenActualAct34[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-signo';
    tarjeta.setAttribute('data-correcta', item.correcto);

    var html = "";
    html += '<p><strong>' + (i + 1) + '.</strong> ' + item.texto.replace("____", "_____") + '</p>';
    html += '<label>Elige el signo: ';
    html += '<select class="select-signo-3-4">';
    html += '<option value="">--</option>';
    html += '<option value=".">.</option>';
    html += '<option value=",">,</option>';
    html += '<option value=":">:</option>';
    html += '<option value=";">;</option>';
    html += '</select></label>';

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
}

function limpiarEstilosAct34() {
  var tarjetas = document.querySelectorAll('#frases-3-4 .tarjeta-signo');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('bien');
    tarjetas[i].classList.remove('mal');
  }
}

function mostrarRetroAct34(mensaje, tipo) {
  var retro = document.getElementById('retro-3-4');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function prepararManejadoresAct34() {
  var btnVerificar = document.getElementById('btn-verificar-3-4');
  var btnRespuesta = document.getElementById('btn-respuesta-3-4');
  var btnNuevos = document.getElementById('btn-nuevos-3-4');

  if (btnVerificar) {
    btnVerificar.addEventListener('click', function() {
      if (bloqueoVerificarAct34) {
        mostrarRetroAct34('Primero da clic en "Nuevos valores / Intentar" para volver a intentarlo.', 'alerta');
        return;
      }
      var tarjetas = document.querySelectorAll('#frases-3-4 .tarjeta-signo');
      if (!tarjetas.length) return;

      limpiarEstilosAct34();
      var todoLleno = true;
      var aciertosLocales = 0;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var sel = t.querySelector('.select-signo-3-4');
        var val = sel ? sel.value : "";
        if (!val) {
          todoLleno = false;
        }
      }
      if (!todoLleno) {
        mostrarRetroAct34('Te falta elegir un signo en alguna oración.', 'alerta');
        return;
      }

      for (var j = 0; j < tarjetas.length; j++) {
        var tj = tarjetas[j];
        var correctaJ = tj.getAttribute('data-correcta');
        var selJ = tj.querySelector('.select-signo-3-4');
        var elegidoJ = selJ ? selJ.value : "";
        if (elegidoJ === correctaJ) {
          tj.classList.add('bien');
          aciertosLocales += 1;
        } else {
          tj.classList.add('mal');
        }
      }

      totalIntentos += 1;
      if (aciertosLocales === tarjetas.length) {
        totalAciertos += 1;
        mostrarRetroAct34('¡Excelente! Todos los signos son correctos.', 'ok');
      } else {
        mostrarRetroAct34('Revisa las oraciones en rojo. Piensa si el signo separa ideas, presenta una lista o une dos frases relacionadas.', 'error');
      }
      actualizarAciertos();
    });
  }

  if (btnRespuesta) {
    btnRespuesta.addEventListener('click', function() {
      var tarjetas = document.querySelectorAll('#frases-3-4 .tarjeta-signo');
      if (!tarjetas.length) return;
      limpiarEstilosAct34();
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var correcta = t.getAttribute('data-correcta');
        var sel = t.querySelector('.select-signo-3-4');
        if (sel) {
          sel.value = correcta;
        }
        t.classList.add('bien');
      }
      mostrarRetroAct34('Observa cómo cada signo ayuda a que la instrucción se entienda mejor.', 'ok');
      bloqueoVerificarAct34 = true;
    });
  }

  if (btnNuevos) {
    btnNuevos.addEventListener('click', function() {
      mezclarFrasesAct34();
      renderizarFrasesAct34();
      limpiarEstilosAct34();
      mostrarRetroAct34('Elige de nuevo el signo que falta en cada instrucción.', 'alerta');
      bloqueoVerificarAct34 = false;
    });
  }
}

function prepararActividad34() {
  mezclarFrasesAct34();
  renderizarFrasesAct34();
  limpiarEstilosAct34();
  mostrarRetroAct34('Elige el signo que falta en cada instrucción.', 'alerta');
  bloqueoVerificarAct34 = false;
  prepararManejadoresAct34();
}

// ===============================
// Actividad 4.º-1: Detective del instructivo correcto
// ===============================
var textosAct41 = [
  {
    id: "A",
    esInstructivo: true,
    titulo: "Receta para preparar una limonada",
    texto: "1) Exprime tres limones. 2) Agrega dos vasos de agua. 3) Endulza al gusto. 4) Mezcla muy bien antes de servir."
  },
  {
    id: "B",
    esInstructivo: true,
    titulo: "Reglamento del salón de clases",
    texto: "1) Entrar en silencio. 2) Mantener el lugar limpio. 3) Respetar el turno de palabra. 4) Guardar el material al terminar."
  },
  {
    id: "C",
    esInstructivo: false,
    titulo: "Publicidad de un juguete",
    texto: "¡El nuevo Súper Robot XR-3000 ha llegado! Con luces brillantes y sonidos increíbles. Encuéntralo en tu tienda favorita."
  },
  {
    id: "D",
    esInstructivo: false,
    titulo: "Texto informativo sobre el Sol",
    texto: "El Sol es una estrella compuesta principalmente de hidrógeno y helio. Su energía permite la vida en la Tierra y regula el clima del planeta."
  }
];

var ordenActualAct41 = [];
var bloqueoVerificarAct41 = false;

function mezclarArray(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

function mezclarTextosAct41() {
  ordenActualAct41 = textosAct41.slice(0);
  mezclarArray(ordenActualAct41);
}

function renderizarTextosAct41() {
  var cont = document.getElementById('opciones-4-1');
  if (!cont) return;
  cont.innerHTML = "";
  for (var i = 0; i < ordenActualAct41.length; i++) {
    var item = ordenActualAct41[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-texto';
    tarjeta.setAttribute('data-id', item.id);
    tarjeta.setAttribute('data-instructivo', item.esInstructivo ? '1' : '0');

    var idCheck = 'opcion-4-1-' + i;

    var html = '';
    html += '<label style="display:flex;align-items:flex-start;gap:6px;cursor:pointer;">';
    html += '<input type="checkbox" value="' + item.id + '" id="' + idCheck + '" class="check-4-1">';
    html += '<div>';
    html += '<h3>' + item.titulo + '</h3>';
    html += '<p>' + item.texto + '</p>';
    html += '</div></label>';

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
}

function limpiarEstilosAct41() {
  var tarjetas = document.querySelectorAll('#opciones-4-1 .tarjeta-texto');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('tarjeta-correcta');
    tarjetas[i].classList.remove('tarjeta-incorrecta');
  }
}

function mostrarRetroAct41(mensaje, tipo) {
  var retro = document.getElementById('retro-4-1');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function prepararActividad41() {
  mezclarTextosAct41();
  renderizarTextosAct41();
  limpiarEstilosAct41();
  mostrarRetroAct41('Marca los textos que sean instructivos.', 'alerta');
  bloqueoVerificarAct41 = false;

  var btnVerificar = document.getElementById('btn-verificar-4-1');
  var btnRespuesta = document.getElementById('btn-respuesta-4-1');
  var btnNuevos = document.getElementById('btn-nuevos-4-1');

  if (btnVerificar) {
    btnVerificar.onclick = function() {
      if (bloqueoVerificarAct41) {
        mostrarRetroAct41('Primero da clic en "Nuevos valores / Intentar".', 'alerta');
        return;
      }
      var tarjetas = document.querySelectorAll('#opciones-4-1 .tarjeta-texto');
      if (!tarjetas.length) return;

      limpiarEstilosAct41();
      var haySeleccion = false;
      var todoBien = true;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var esInstr = t.getAttribute('data-instructivo') === '1';
        var check = t.querySelector('.check-4-1');
        var marcado = check && check.checked;

        if (marcado) {
          haySeleccion = true;
        }

        if (esInstr && marcado) {
          t.classList.add('tarjeta-correcta');
        } else if (!esInstr && marcado) {
          t.classList.add('tarjeta-incorrecta');
          todoBien = false;
        } else if (esInstr && !marcado) {
          t.classList.add('tarjeta-incorrecta');
          todoBien = false;
        }
      }

      if (!haySeleccion) {
        mostrarRetroAct41('Marca al menos un texto antes de verificar.', 'alerta');
        limpiarEstilosAct41();
        return;
      }

      totalIntentos += 1;
      if (todoBien) {
        totalAciertos += 1;
        mostrarRetroAct41('¡Excelente! Elegiste correctamente los textos instructivos.', 'ok');
      } else {
        mostrarRetroAct41('Revisa: los textos instructivos explican pasos o reglas para hacer algo.', 'error');
      }
      actualizarAciertos();
    };
  }

  if (btnRespuesta) {
    btnRespuesta.onclick = function() {
      var tarjetas = document.querySelectorAll('#opciones-4-1 .tarjeta-texto');
      if (!tarjetas.length) return;
      limpiarEstilosAct41();
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var esInstr = t.getAttribute('data-instructivo') === '1';
        var check = t.querySelector('.check-4-1');
        if (check) {
          check.checked = esInstr;
        }
        if (esInstr) {
          t.classList.add('tarjeta-correcta');
        }
      }
      mostrarRetroAct41('Estos son los textos instructivos. Observa que indican pasos o reglas.', 'ok');
      bloqueoVerificarAct41 = true;
    };
  }

  if (btnNuevos) {
    btnNuevos.onclick = function() {
      prepararActividad41();
    };
  }
}

// ===============================
// Actividad 4.º-2: Verbos y términos secuenciales
// ===============================
var secuenciasAct42 = [
  {
    id: "s1",
    titulo: "Preparar tu mochila para la escuela",
    oraciones: [
      {
        id: "o1",
        inicio: "",
        hueco: "____ revisa tu horario del día siguiente.",
        correcto: "Primero"
      },
      {
        id: "o2",
        inicio: "",
        hueco: "____ coloca los cuadernos y libros que necesitas.",
        correcto: "Luego"
      },
      {
        id: "o3",
        inicio: "",
        hueco: "____ guarda tu estuche, colores y lápices.",
        correcto: "Después"
      },
      {
        id: "o4",
        inicio: "",
        hueco: "____ verifica que todo esté dentro antes de cerrar la mochila.",
        correcto: "Finalmente"
      }
    ],
    banco: ["Primero", "Luego", "Después", "Finalmente"]
  }
];

var indiceActualAct42 = 0;
var bloqueoVerificarAct42 = false;

function obtenerSecuenciaActualAct42() {
  if (secuenciasAct42.length === 0) return null;
  if (indiceActualAct42 < 0 || indiceActualAct42 >= secuenciasAct42.length) {
    indiceActualAct42 = 0;
  }
  return secuenciasAct42[indiceActualAct42];
}

function mezclarArraySimple(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

function renderizarActividad42() {
  var sec = obtenerSecuenciaActualAct42();
  if (!sec) return;

  var banco = document.getElementById('banco-4-2');
  var contOraciones = document.getElementById('oraciones-4-2');
  if (!banco || !contOraciones) return;

  banco.innerHTML = "";
  contOraciones.innerHTML = "";

  var termos = sec.banco.slice(0);
  mezclarArraySimple(termos);
  for (var i = 0; i < termos.length; i++) {
    var termino = termos[i];
    var chip = document.createElement('div');
    chip.className = 'chip-termino';
    chip.setAttribute('draggable', 'true');
    chip.setAttribute('data-termino', termino);
    chip.id = 'chip-4-2-' + i;
    chip.textContent = termino;
    banco.appendChild(chip);
  }

  for (var j = 0; j < sec.oraciones.length; j++) {
    var or = sec.oraciones[j];
    var p = document.createElement('p');

    var spanNumero = document.createElement('strong');
    spanNumero.textContent = (j + 1) + ")";
    p.appendChild(spanNumero);
    p.appendChild(document.createTextNode(" "));

    var partes = or.hueco.split("____");
    if (partes[0]) {
      p.appendChild(document.createTextNode(partes[0]));
    }

    var drop = document.createElement('span');
    drop.className = 'drop-termino';
    drop.setAttribute('data-correcto', or.correcto);
    drop.setAttribute('data-oid', or.id);
    p.appendChild(drop);

    if (partes[1]) {
      p.appendChild(document.createTextNode(partes[1]));
    }

    contOraciones.appendChild(p);
  }

  configurarDragAndDropAct42();
}

function configurarDragAndDropAct42() {
  var chips = document.querySelectorAll('.chip-termino');
  var drops = document.querySelectorAll('.drop-termino');
  var banco = document.getElementById('banco-4-2');

  function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', this.id);
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }

  function handleDropEnDrop(e) {
    e.preventDefault();
    var idChip = e.dataTransfer.getData('text/plain');
    if (!idChip) return;
    var chip = document.getElementById(idChip);
    if (!chip) return;

    var existente = this.querySelector('.chip-termino');
    if (existente && banco) {
      banco.appendChild(existente);
    }

    this.classList.remove('drop-bien');
    this.classList.remove('drop-mal');
    this.appendChild(chip);
  }

  function handleDropEnBanco(e) {
    e.preventDefault();
    var idChip = e.dataTransfer.getData('text/plain');
    if (!idChip) return;
    var chip = document.getElementById(idChip);
    if (!chip) return;
    banco.appendChild(chip);
  }

  for (var i = 0; i < chips.length; i++) {
    chips[i].addEventListener('dragstart', handleDragStart);
  }

  for (var j = 0; j < drops.length; j++) {
    drops[j].addEventListener('dragover', handleDragOver);
    drops[j].addEventListener('drop', handleDropEnDrop);
  }

  if (banco) {
    banco.addEventListener('dragover', handleDragOver);
    banco.addEventListener('drop', handleDropEnBanco);
  }
}

function mostrarRetroAct42(mensaje, tipo) {
  var retro = document.getElementById('retro-4-2');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function limpiarEstilosAct42() {
  var drops = document.querySelectorAll('.drop-termino');
  for (var i = 0; i < drops.length; i++) {
    drops[i].classList.remove('drop-bien');
    drops[i].classList.remove('drop-mal');
  }
}

function prepararActividad42() {
  renderizarActividad42();
  mostrarRetroAct42('Arrastra cada término al lugar donde mejor complete la instrucción.', 'alerta');
  bloqueoVerificarAct42 = false;

  var btnVerificar = document.getElementById('btn-verificar-4-2');
  var btnRespuesta = document.getElementById('btn-respuesta-4-2');
  var btnNuevos = document.getElementById('btn-nuevos-4-2');

  if (btnVerificar) {
    btnVerificar.onclick = function() {
      if (bloqueoVerificarAct42) {
        mostrarRetroAct42('Primero da clic en "Nuevos valores / Intentar".', 'alerta');
        return;
      }
      var drops = document.querySelectorAll('.drop-termino');
      if (!drops.length) return;

      var faltan = false;
      for (var i = 0; i < drops.length; i++) {
        var d = drops[i];
        var chip = d.querySelector('.chip-termino');
        if (!chip) {
          faltan = true;
        }
      }
      if (faltan) {
        mostrarRetroAct42('Te falta colocar algunos términos. Completa todos los huecos.', 'alerta');
        return;
      }

      var todoBien = true;
      limpiarEstilosAct42();

      for (var j = 0; j < drops.length; j++) {
        var dj = drops[j];
        var correcto = dj.getAttribute('data-correcto');
        var chipDj = dj.querySelector('.chip-termino');
        var valor = chipDj ? chipDj.getAttribute('data-termino') : "";
        if (valor === correcto) {
          dj.classList.add('drop-bien');
        } else {
          dj.classList.add('drop-mal');
          todoBien = false;
        }
      }

      totalIntentos += 1;
      if (todoBien) {
        totalAciertos += 1;
        mostrarRetroAct42('¡Muy bien! Colocaste correctamente todos los términos secuenciales.', 'ok');
      } else {
        mostrarRetroAct42('Revisa los huecos marcados en rojo. Observa el orden de las acciones.', 'error');
      }
      actualizarAciertos();
    };
  }

  if (btnRespuesta) {
    btnRespuesta.onclick = function() {
      var sec = obtenerSecuenciaActualAct42();
      if (!sec) return;
      var banco = document.getElementById('banco-4-2');
      var drops = document.querySelectorAll('.drop-termino');
      if (!banco || !drops.length) return;

      for (var i = 0; i < drops.length; i++) {
        var d = drops[i];
        var correcto = d.getAttribute('data-correcto');

        var actual = d.querySelector('.chip-termino');
        if (actual) {
          var valActual = actual.getAttribute('data-termino');
          if (valActual !== correcto) {
            banco.appendChild(actual);
          }
        }

        var chips = document.querySelectorAll('.chip-termino');
        for (var j = 0; j < chips.length; j++) {
          var ch = chips[j];
          var valCh = ch.getAttribute('data-termino');
          if (valCh === correcto) {
            d.appendChild(ch);
            break;
          }
        }

        d.classList.remove('drop-mal');
        d.classList.add('drop-bien');
      }

      mostrarRetroAct42('Así se acomodan los términos: observa el orden en que suceden las acciones.', 'ok');
      bloqueoVerificarAct42 = true;
    };
  }

  if (btnNuevos) {
    btnNuevos.onclick = function() {
      prepararActividad42();
    };
  }
}

// ===============================
// Actividad 4.º-3: Detecta el paso que NO pertenece
// ===============================
var pasosAct43 = [
  { texto: "Coloca una rebanada de pan.", incorrecto: false },
  { texto: "Unta mayonesa o crema.", incorrecto: false },
  { texto: "Agrega jamón o queso.", incorrecto: false },
  { texto: "Cubre con otra rebanada.", incorrecto: false },
  { texto: "Métete debajo de la mesa a jugar.", incorrecto: true }
];

var ordenActualAct43 = [];
var bloqueoVerificarAct43 = false;

function mezclarAct43() {
  ordenActualAct43 = pasosAct43.slice();
  mezclarArray(ordenActualAct43);
}

function renderizarAct43() {
  var cont = document.getElementById('pasos-4-3');
  if (!cont) return;
  cont.innerHTML = "";
  for (var i = 0; i < ordenActualAct43.length; i++) {
    var paso = ordenActualAct43[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-texto';
    tarjeta.dataset.incorrecto = paso.incorrecto ? "1" : "0";
    tarjeta.innerHTML = '<label><input type="radio" name="pasoIncorrecto" value="' + i + '"> ' + paso.texto + '</label>';
    cont.appendChild(tarjeta);
  }
}

function mostrarRetroAct43(msg, tipo) {
  var retro = document.getElementById('retro-4-3');
  if (!retro) return;
  retro.textContent = msg;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function limpiarAct43() {
  var tarjetas = document.querySelectorAll('#pasos-4-3 .tarjeta-texto');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('tarjeta-correcta','tarjeta-incorrecta');
  }
}

function prepararAct43() {
  mezclarAct43();
  renderizarAct43();
  limpiarAct43();
  mostrarRetroAct43('Elige el paso que NO corresponde al instructivo.', 'alerta');
  bloqueoVerificarAct43 = false;

  var btnV = document.getElementById('btn-verificar-4-3');
  var btnR = document.getElementById('btn-respuesta-4-3');
  var btnN = document.getElementById('btn-nuevos-4-3');

  if (btnV) {
    btnV.onclick = function() {
      if (bloqueoVerificarAct43) {
        mostrarRetroAct43('Da clic en “Nuevos valores / Intentar” primero.', 'alerta');
        return;
      }
      var sel = document.querySelector('input[name="pasoIncorrecto"]:checked');
      if (!sel) {
        mostrarRetroAct43('Selecciona un paso antes de verificar.', 'alerta');
        return;
      }
      var idx = parseInt(sel.value, 10);
      var tarjetas = document.querySelectorAll('#pasos-4-3 .tarjeta-texto');
      totalIntentos++;

      if (ordenActualAct43[idx].incorrecto) {
        totalAciertos++;
        tarjetas[idx].classList.add('tarjeta-correcta');
        mostrarRetroAct43('¡Muy bien! Ese paso NO pertenece.', 'ok');
      } else {
        tarjetas[idx].classList.add('tarjeta-incorrecta');
        mostrarRetroAct43('Ese paso sí pertenece. Busca el que no tiene relación.', 'error');
      }
      actualizarAciertos();
    };
  }

  if (btnR) {
    btnR.onclick = function() {
      var tarjetas = document.querySelectorAll('#pasos-4-3 .tarjeta-texto');
      for (var i = 0; i < tarjetas.length; i++) {
        tarjetas[i].classList.remove('tarjeta-correcta','tarjeta-incorrecta');
        if (tarjetas[i].dataset.incorrecto === "1") {
          tarjetas[i].classList.add('tarjeta-correcta');
          var input = tarjetas[i].querySelector('input[type="radio"]');
          if (input) input.checked = true;
        }
      }
      mostrarRetroAct43('Este es el paso que NO pertenece.', 'ok');
      bloqueoVerificarAct43 = true;
    };
  }

  if (btnN) {
    btnN.onclick = function() {
      prepararAct43();
    };
  }
}

// ===============================
// Actividad 4.º-4: Elige la palabra correcta (homónimas)
// ===============================
var bancoHomonimas44 = [
  {
    id: "h1",
    textoInicio: "María",
    hueco: "____ que regresar por su cuaderno.",
    opciones: ["tuvo", "tubo"],
    correcta: "tuvo"
  },
  {
    id: "h2",
    textoInicio: "No quiero que te",
    hueco: "____ por ese camino.",
    opciones: ["vaya", "valla"],
    correcta: "vaya"
  },
  {
    id: "h3",
    textoInicio: "Hoy ya he",
    hueco: "____ toda mi tarea.",
    opciones: ["hecho", "echo"],
    correcta: "hecho"
  },
  {
    id: "h4",
    textoInicio: "Ojalá que",
    hueco: "____ suficiente tiempo para terminar.",
    opciones: ["haya", "halla"],
    correcta: "haya"
  },
  {
    id: "h5",
    textoInicio: "Vamos a",
    hueco: "____ las verduras antes de servirlas.",
    opciones: ["cocer", "coser"],
    correcta: "cocer"
  },
  {
    id: "h6",
    textoInicio: "Voy a",
    hueco: "____ un audio para la clase.",
    opciones: ["grabar", "gravar"],
    correcta: "grabar"
  }
];

var itemsSeleccionados44 = [];
var bloqueoVerificarAct44 = false;

function mezclarArray44(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
}

function prepararItems44() {
  itemsSeleccionados44 = bancoHomonimas44.slice(0);
  mezclarArray44(itemsSeleccionados44);
  itemsSeleccionados44 = itemsSeleccionados44.slice(0, 4);
}

function renderizarAct44() {
  var cont = document.getElementById('items-4-4');
  if (!cont) return;
  cont.innerHTML = "";

  for (var i = 0; i < itemsSeleccionados44.length; i++) {
    var it = itemsSeleccionados44[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-signo';
    tarjeta.setAttribute('data-id', it.id);
    tarjeta.setAttribute('data-correcta', it.correcta);

    var html = "";
    html += '<p>';
    if (it.textoInicio && it.textoInicio.length > 0) {
      html += it.textoInicio + ' ';
    }
    html += '<span class="hueco-44">____</span>';
    html += it.hueco.replace("____", "");
    html += '</p>';
    html += '<label>Elige la palabra correcta: ';
    html += '<select class="select-homonima-44">';
    html += '<option value="">--</option>';
    for (var j = 0; j < it.opciones.length; j++) {
      html += '<option value="' + it.opciones[j] + '">' + it.opciones[j] + '</option>';
    }
    html += '</select></label>';

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
}

function mostrarRetroAct44(mensaje, tipo) {
  var retro = document.getElementById('retro-4-4');
  if (!retro) return;
  retro.textContent = mensaje;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function limpiarEstilosAct44() {
  var tarjetas = document.querySelectorAll('#items-4-4 .tarjeta-signo');
  for (var i = 0; i < tarjetas.length; i++) {
    tarjetas[i].classList.remove('bien');
    tarjetas[i].classList.remove('mal');
  }
}

function prepararActividad44() {
  prepararItems44();
  renderizarAct44();
  limpiarEstilosAct44();
  mostrarRetroAct44('Elige la palabra correcta en cada oración.', 'alerta');
  bloqueoVerificarAct44 = false;

  var btnVerificar = document.getElementById('btn-verificar-4-4');
  var btnRespuesta = document.getElementById('btn-respuesta-4-4');
  var btnNuevos = document.getElementById('btn-nuevos-4-4');

  if (btnVerificar) {
    btnVerificar.onclick = function() {
      if (bloqueoVerificarAct44) {
        mostrarRetroAct44('Primero da clic en "Nuevos valores / Intentar".', 'alerta');
        return;
      }
      var tarjetas = document.querySelectorAll('#items-4-4 .tarjeta-signo');
      if (!tarjetas.length) return;

      var faltan = false;
      limpiarEstilosAct44();
      var todoBien = true;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var sel = t.querySelector('.select-homonima-44');
        var valor = sel ? sel.value : "";
        if (!valor) {
          faltan = true;
        }
      }
      if (faltan) {
        mostrarRetroAct44('Te falta elegir la palabra en alguna oración.', 'alerta');
        return;
      }

      for (var j = 0; j < tarjetas.length; j++) {
        var tj = tarjetas[j];
        var correcto = tj.getAttribute('data-correcta');
        var selj = tj.querySelector('.select-homonima-44');
        var valj = selj ? selj.value : "";
        if (valj === correcto) {
          tj.classList.add('bien');
        } else {
          tj.classList.add('mal');
          todoBien = false;
        }
      }

      totalIntentos += 1;
      if (todoBien) {
        totalAciertos += 1;
        mostrarRetroAct44('¡Muy bien! Elegiste correctamente todas las palabras.', 'ok');
      } else {
        mostrarRetroAct44('Revisa las oraciones marcadas en rojo y piensa en el significado de cada palabra.', 'error');
      }
      actualizarAciertos();
    };
  }

  if (btnRespuesta) {
    btnRespuesta.onclick = function() {
      var tarjetas = document.querySelectorAll('#items-4-4 .tarjeta-signo');
      if (!tarjetas.length) return;

      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var correcto = t.getAttribute('data-correcta');
        var sel = t.querySelector('.select-homonima-44');
        if (sel) {
          sel.value = correcto;
        }
        t.classList.remove('mal');
        t.classList.add('bien');
      }

      mostrarRetroAct44('Observa cómo cambia el significado si usas otra palabra.', 'ok');
      bloqueoVerificarAct44 = true;
    };
  }

  if (btnNuevos) {
    btnNuevos.onclick = function() {
      prepararActividad44();
    };
  }
}

// ===============================
// Actividad 4.º-5: Corrige el instructivo (signos)
// ===============================
var frasesAct45 = [
  {
    texto: "Primero coloca agua en el vaso ____ agrega dos cucharadas de jugo.",
    opciones: [",", "."],
    correcta: ","
  },
  {
    texto: "Luego mezcla bien los ingredientes ____ sírvelos fríos.",
    opciones: [",", "."],
    correcta: ","
  },
  {
    texto: "Finalmente disfruta tu bebida ____ compártela con tu familia.",
    opciones: [".", ","],
    correcta: "."
  },
  {
    texto: "Antes de comenzar ____ lava tus manos.",
    opciones: [",", ":"],
    correcta: ","
  },
  {
    texto: "Después coloca todo en la mesa ____ organiza tus materiales.",
    opciones: [",", "."],
    correcta: ","
  }
];

var frasesSel45 = [];
var bloqueoVerificarAct45 = false;

function mezclar45(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
}

function prepararItems45() {
  frasesSel45 = frasesAct45.slice(0);
  mezclar45(frasesSel45);
  frasesSel45 = frasesSel45.slice(0, 4);
}

function renderizarAct45() {
  var cont = document.getElementById('items-4-5');
  if (!cont) return;
  cont.innerHTML = "";

  for (var i = 0; i < frasesSel45.length; i++) {
    var fr = frasesSel45[i];
    var tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-signo';
    tarjeta.setAttribute('data-correcta', fr.correcta);

    var html = "<p>" + fr.texto.replace("____", "<span class='hueco-45'>____</span>") + "</p>";
    html += "<label>Selecciona el signo correcto: ";
    html += "<select class='select-signo-45'><option value=''>--</option>";
    for (var j = 0; j < fr.opciones.length; j++) {
      html += "<option value='" + fr.opciones[j] + "'>" + fr.opciones[j] + "</option>";
    }
    html += "</select></label>";

    tarjeta.innerHTML = html;
    cont.appendChild(tarjeta);
  }
}

function limpiarAct45() {
  var t = document.querySelectorAll('#items-4-5 .tarjeta-signo');
  for (var i = 0; i < t.length; i++) {
    t[i].classList.remove('bien', 'mal');
  }
}

function mostrarRetroAct45(msg, tipo) {
  var retro = document.getElementById('retro-4-5');
  if (!retro) return;
  retro.textContent = msg;
  retro.classList.remove('retro-ok','retro-error','retro-alerta');
  if (tipo === 'ok') retro.classList.add('retro-ok');
  if (tipo === 'error') retro.classList.add('retro-error');
  if (tipo === 'alerta') retro.classList.add('retro-alerta');
}

function prepararActividad45() {
  prepararItems45();
  renderizarAct45();
  limpiarAct45();
  mostrarRetroAct45('Coloca los signos de puntuación correctos.', 'alerta');
  bloqueoVerificarAct45 = false;

  var btnVerificar = document.getElementById('btn-verificar-4-5');
  var btnRespuesta = document.getElementById('btn-respuesta-4-5');
  var btnNuevos = document.getElementById('btn-nuevos-4-5');

  if (btnVerificar) {
    btnVerificar.onclick = function() {
      if (bloqueoVerificarAct45) {
        mostrarRetroAct45('Primero da clic en "Nuevos valores / Intentar".', 'alerta');
        return;
      }

      var tarjetas = document.querySelectorAll('#items-4-5 .tarjeta-signo');
      var faltan = false;
      limpiarAct45();

      for (var i = 0; i < tarjetas.length; i++) {
        var sel = tarjetas[i].querySelector('.select-signo-45');
        if (!sel.value) faltan = true;
      }
      if (faltan) {
        mostrarRetroAct45('Selecciona los signos en todas las oraciones.', 'alerta');
        return;
      }

      var todoBien = true;
      totalIntentos++;

      for (var j = 0; j < tarjetas.length; j++) {
        var t = tarjetas[j];
        var sel = t.querySelector('.select-signo-45');
        if (sel.value === t.getAttribute('data-correcta')) {
          t.classList.add('bien');
        } else {
          t.classList.add('mal');
          todoBien = false;
        }
      }

      if (todoBien) {
        totalAciertos++;
        mostrarRetroAct45('¡Muy bien! Corregiste todos los signos.', 'ok');
      } else {
        mostrarRetroAct45('Revisa los signos marcados en rojo.', 'error');
      }
      actualizarAciertos();
    };
  }

  if (btnRespuesta) {
    btnRespuesta.onclick = function() {
      var tarjetas = document.querySelectorAll('#items-4-5 .tarjeta-signo');
      for (var i = 0; i < tarjetas.length; i++) {
        var t = tarjetas[i];
        var correcto = t.getAttribute('data-correcta');
        var sel = t.querySelector('.select-signo-45');
        sel.value = correcto;
        t.classList.add('bien');
      }
      mostrarRetroAct45('Observa el uso correcto de los signos.', 'ok');
      bloqueoVerificarAct45 = true;
    };
  }

  if (btnNuevos) {
    btnNuevos.onclick = function() {
      prepararActividad45();
    };
  }
}



// =====================
// Inicio
// =====================
window.addEventListener('DOMContentLoaded', function() {
  prepararBotonesNavegacion();
  iniciarReloj();
  inicializarAciertos();
  prepararActividad31();
  prepararActividad32();
  prepararActividad33();
  prepararActividad34();
  prepararActividad41();
  prepararActividad42();
  prepararAct43();
  prepararActividad44();
  prepararActividad45();
});
