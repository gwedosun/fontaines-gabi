// =========================================================
// CONFIGURAÇÃO DA WEBCAM (OPÇÃO A: EMBED YOUTUBE / TWITCH)
// =========================================================
// Cole aqui a URL de incorporação da sua live quando quiser transmitir:
// Exemplo YouTube: "https://www.youtube.com/embed/ID_DA_LIVE?autoplay=1&mute=1"
// Exemplo Twitch:  "https://player.twitch.tv/?channel=SEU_CANAL&parent=SEU_USUARIO.github.io"
const LIVE_STREAM_URL = "https://www.youtube.com/embed/BOjrSH748S4?autoplay=1&mute=1&controls=0&modestbranding=1";

// https://youtube.com/live/BOjrSH748S4?feature=share

const webcamIframe = document.getElementById("webcam-iframe");
const offlineScreen = document.getElementById("offline-screen");
const statusText = document.getElementById("cam-status-text");
const toggleDemoBtn = document.getElementById("toggle-demo-btn");

function initWebcam() {
  if (LIVE_STREAM_URL.trim() !== "") {
    webcamIframe.src = LIVE_STREAM_URL;
    offlineScreen.classList.add("hidden");
    statusText.textContent = "ON AIR";
  } else {
    offlineScreen.classList.remove("hidden");
    statusText.textContent = "OFFLINE";
  }
}

// Botão para alternar visualização da tela de sinal na prévia
toggleDemoBtn.addEventListener("click", () => {
  offlineScreen.classList.toggle("hidden");
  const isOffline = !offlineScreen.classList.contains("hidden");
  statusText.textContent = isOffline ? "OFFLINE" : "PREVIEW";
});

initWebcam();

// =========================================================
// RELÓGIO EM TEMPO REAL NA BARRA SUPERIOR
// =========================================================
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("pt-BR", { hour12: false });
  document.getElementById("live-clock").textContent = timeStr;
}
setInterval(updateClock, 1000);
updateClock();

// =========================================================
// PLAYER DE MÚSICA RETRÔ
// =========================================================
// Para tocar músicas reais, crie uma pasta "audio/" no repositório
// e coloque os caminhos em "src" (ex: "audio/brooklyn-baby.mp3").
const tracks = [
  { title: "01. Lana Del Rey — Brooklyn Baby", src: "" },
  { title: "02. Halsey — Gasoline", src: "" },
  { title: "03. Marina — Teen Idle", src: "" },
  { title: "04. Sky Ferreira — Everything Is Embarrassing", src: "" }
];

let currentTrackIndex = 0;
let isPlaying = false;
let fakeProgress = 0;
let fakeInterval = null;

const audioPlayer = document.getElementById("audio-player");
const trackTitleEl = document.getElementById("track-title");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const playlistItems = document.querySelectorAll("#playlist li");

function loadTrack(index) {
  currentTrackIndex = index;
  const track = tracks[index];
  trackTitleEl.textContent = track.title;

  playlistItems.forEach((li) => li.classList.remove("active"));
  playlistItems[index].classList.add("active");

  if (track.src) {
    audioPlayer.src = track.src;
  } else {
    audioPlayer.removeAttribute("src");
  }
  fakeProgress = 0;
  progressBar.style.width = "0%";
}

function togglePlay() {
  const track = tracks[currentTrackIndex];
  isPlaying = !isPlaying;
  playBtn.textContent = isPlaying ? "PAUSE" : "PLAY";

  if (track.src) {
    isPlaying ? audioPlayer.play() : audioPlayer.pause();
  } else {
    // Simula a barra de progresso visualmente caso ainda não tenha adicionado MP3s
    clearInterval(fakeInterval);
    if (isPlaying) {
      fakeInterval = setInterval(() => {
        fakeProgress = (fakeProgress + 1) % 100;
        progressBar.style.width = `${fakeProgress}%`;
      }, 500);
    }
  }
}

audioPlayer.addEventListener("timeupdate", () => {
  if (audioPlayer.duration) {
    const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.style.width = `${pct}%`;
  }
});

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", () => {
  const prev = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(prev);
  if (isPlaying) togglePlay();
});
nextBtn.addEventListener("click", () => {
  const next = (currentTrackIndex + 1) % tracks.length;
  loadTrack(next);
  if (isPlaying) togglePlay();
});

playlistItems.forEach((item) => {
  item.addEventListener("click", () => {
    const idx = Number(item.dataset.index);
    loadTrack(idx);
    isPlaying = false;
    togglePlay();
  });
});

loadTrack(0);

