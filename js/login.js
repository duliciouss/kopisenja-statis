// =============================================================
// Pertemuan 9 — Validasi form login (login.html)
// Di pertemuan 8 class is-invalid ditulis tetap di HTML.
// Sekarang JavaScript yang MENYALAKAN dan MEMATIKAN "saklar" itu.
//
// PENTING: ini hanya untuk kenyamanan pengguna. JavaScript bisa dimatikan,
// jadi server (PHP di Tahap 2, Laravel di Tahap 3) tetap wajib memeriksa lagi.
// =============================================================

// 1. AMBIL elemen
const formLogin = document.querySelector("#form-login");
const inputEmail = document.querySelector("#email");
const inputSandi = document.querySelector("#sandi");

// 2. DENGARKAN saat form dikirim (tombol Masuk diklik ATAU Enter ditekan)
formLogin.addEventListener("submit", function (event) {
  // Hentikan pengiriman dulu. Tanpa baris ini halaman langsung pindah
  // dan pesan error tidak sempat terlihat.
  event.preventDefault();

  let semuaBenar = true;

  // 3. UBAH: periksa email. Syarat sederhana: ada "@" dan ada "."
  if (inputEmail.value.includes("@") && inputEmail.value.includes(".")) {
    inputEmail.classList.remove("is-invalid");
  } else {
    inputEmail.classList.add("is-invalid");
    semuaBenar = false;
  }

  // Periksa kata sandi: minimal 8 karakter
  if (inputSandi.value.length >= 8) {
    inputSandi.classList.remove("is-invalid");
  } else {
    inputSandi.classList.add("is-invalid");
    semuaBenar = false;
  }

  // Bila keduanya lolos, pindah ke dasbor.
  // (Belum ada pengecekan sandi yang sebenarnya. Itu tugas server di Tahap 2.)
  if (semuaBenar) {
    window.location.href = "admin.html";
  }
});

// Tantangan: garis merah hilang begitu pengguna mulai memperbaiki isian.
// Kejadian "input" terjadi setiap kali isi kotak berubah (setiap huruf).
inputEmail.addEventListener("input", function () {
  inputEmail.classList.remove("is-invalid");
});
inputSandi.addEventListener("input", function () {
  inputSandi.classList.remove("is-invalid");
});
