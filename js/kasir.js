// =============================================================
// Pertemuan 9 — Latihan mandiri: kasir (admin-kasir.html)
// Level 1: hitung total.  Level 2: diskon 10% bila subtotal ≥ Rp100.000.
// Level 3: pesan bila belum ada yang dipesan.
// =============================================================

// Harga disimpan sebagai angka (number), bukan teks "Rp18.000"
const HARGA_KOPI = 18000;
const HARGA_AMERICANO = 15000;
const HARGA_ROTI = 16000;

function rupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// 1. AMBIL
const formKasir = document.querySelector("#form-kasir");

// 2. DENGARKAN (submit: tombol Hitung diklik atau Enter di kotak jumlah)
formKasir.addEventListener("submit", function (event) {
  event.preventDefault();

  // .value SELALU berupa teks, walau kotaknya type="number".
  // "2" + 3 = "23" (ingat pemanasan Console). Jadi ubah dulu dengan Number().
  const jumlahKopi = Number(document.querySelector("#jumlah-kopi").value);
  const jumlahAmericano = Number(document.querySelector("#jumlah-americano").value);
  const jumlahRoti = Number(document.querySelector("#jumlah-roti").value);

  const subtotal = jumlahKopi * HARGA_KOPI + jumlahAmericano * HARGA_AMERICANO + jumlahRoti * HARGA_ROTI;

  // Level 2: diskon
  let diskon = 0;
  if (subtotal >= 100000) {
    diskon = subtotal * 0.1;
  }
  const total = subtotal - diskon;

  // 3. UBAH
  document.querySelector("#subtotal").textContent = rupiah(subtotal);
  document.querySelector("#diskon").textContent = "−" + rupiah(diskon);
  document.querySelector("#total").textContent = rupiah(total);

  // Level 3: pesan sesuai keadaan
  const pesan = document.querySelector("#pesan-kasir");
  if (subtotal === 0) {
    pesan.textContent = "Belum ada menu yang dipesan.";
  } else if (diskon > 0) {
    pesan.textContent = "Hemat " + rupiah(diskon) + " berkat diskon 10%.";
  } else {
    pesan.textContent = "Tambah " + rupiah(100000 - subtotal) + " lagi untuk dapat diskon 10%.";
  }
});
