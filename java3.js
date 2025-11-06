// Waktu real-time
function tampilkanTanggal() {
  const tgl = new Date();
  document.getElementById("tanggal").innerHTML = "📅 " + tgl.toLocaleString("id-ID");
}
setInterval(tampilkanTanggal, 1000);


// Detail film
const tombolDetail = document.querySelectorAll(".detail-btn");
tombolDetail.forEach((btn) => {
  btn.addEventListener("click", function () {
    const detail = this.nextElementSibling;
    detail.style.display = detail.style.display === "block" ? "none" : "block";
  });
});

// Dark mode
document.getElementById("darkModeBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
});

// Backsound
const backsound = document.getElementById("backsound");
let isPlaying = false;

document.getElementById("backsoundBtn").addEventListener("click", function () {
  if (isPlaying) {
    backsound.pause();
    this.textContent = "🎵 Backsound";
  } else {
    backsound.play();
    this.textContent = "⏸️ Stop Music";
  }
  isPlaying = !isPlaying;
});
