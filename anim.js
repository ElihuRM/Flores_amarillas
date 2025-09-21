// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
/*var lyricsData = [
  { text: "I wanna be your vacuum cleaner", time: 16 },
  { text: "Breathing in your dust", time: 22 },
  { text: "I wanna be your Ford Cortina", time: 25 },
  { text: "I will never rust", time: 30 },
  { text: "If you like your coffee hot", time: 33 },
  { text: "Let me be your coffee pot", time: 36 },
  { text: "You call the shots, babe", time: 39 },
  { text: "I just wanna be yours", time: 42 },
  { text: "Secrets I have held in my heart", time: 47 },
  { text: "Are harder to hide than I thought", time: 67 },
  { text: "Maybe I just wanna be yours", time: 72 },
  { text: "I wanna be yours", time: 78 },
  { text: "I wanna be yours", time: 83 },
  { text: "Wanna be yours", time: 91 },
  { text: "Wanna be yours", time: 97 },
  { text: "Wanna be yours", time: 104 },
  { text: "Let me be your 'leccy meter", time: 108 },
  { text: "An' I'll never run out", time: 144 },
  { text: "Let me be the portable heater", time: 148 },
  { text: "That you’ll get cold without", time: 153 },
  { text: "I wanna be your setting lotion (Wanna be)", time: 158 },
  { text: "Hold your hair in deep devotion (How deep?)", time: 164 },
  { text: "At least as deep as the Pacific Ocean", time: 169 },
  { text: "I wanna be yours", time: 176 },
  { text: "Secrets I have held in my heart", time: 183 },
  { text: "Are harder to hide than I thought", time: 188 },
  { text: "Maybe I just wanna be yours", time: 140 },
];*/

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.08; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);