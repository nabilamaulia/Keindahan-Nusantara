// Scroll ke konten di index.html
function scrollToContent() {
    const section = document.getElementById("content");
    section.scrollIntoView({ behavior: "smooth" });
}

// Validasi form di kontak.html
function validateForm() {
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
        alert("Semua kolom harus diisi!");
        return false;
    }

    alert("Terima kasih, pesanmu sudah terkirim!");
    return true;
}
// Efek fade-in saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
  const header = document.querySelector("header");
  header.style.opacity = 0;
  header.style.transition = "opacity 1.5s";
  setTimeout(() => header.style.opacity = 1, 200);

  // Efek klik tombol kirim
  const tombol = document.querySelector(".tombol-kirim");
  if (tombol) {
    tombol.addEventListener("click", function(e) {
      e.preventDefault();
      alert("Pesan kamu berhasil dikirim! ");
    });
  }
});
