// =============================================================
// Pertemuan 9 — JavaScript untuk halaman admin Kopi Senja
// Dipasang di admin.html, admin-pesanan.html, dan admin-pesan.html:
//   <script src="js/admin.js"></script>  (sesudah script Bootstrap)
//
// Pola yang dipakai berulang kali, tiga langkah:
//   1. AMBIL elemen       → document.querySelector("#id")
//   2. DENGARKAN kejadian → elemen.addEventListener("click", function () { ... })
//   3. UBAH halaman       → textContent, innerHTML, classList, setAttribute
// =============================================================

console.log("admin.js sudah terpasang"); // Langkah 1: bukti file terbaca. Lihat di tab Console.


// ---------- Langkah 2: mode gelap ----------
// Bootstrap 5.3 sudah punya mode gelap: cukup atribut data-bs-theme="dark" di <html>.
// Tugas kita hanya memasang dan melepas atribut itu saat tombol diklik.

const tombolTema = document.querySelector("#tombol-tema");
const halaman = document.documentElement; // documentElement = tag <html>

tombolTema.addEventListener("click", function () {
  if (halaman.getAttribute("data-bs-theme") === "dark") {
    halaman.setAttribute("data-bs-theme", "light");
    tombolTema.innerHTML = '<i class="bi bi-moon-stars"></i>';
  } else {
    halaman.setAttribute("data-bs-theme", "dark");
    tombolTema.innerHTML = '<i class="bi bi-sun"></i>';
  }
});


// ---------- Langkah 5: tabel pesanan dari array ----------
// Data ditulis SEKALI sebagai array berisi objek. HTML-nya dibuat oleh perulangan.
// Di Tahap 3 array ini datang dari database lewat Laravel, polanya sama (@foreach).

const pesanan = [
  { kode: "KS-0231", nama: "Rina", isi: "2× Kopi Susu Senja, 1× Roti Bakar Cokelat", total: 52000, status: "Baru" },
  { kode: "KS-0230", nama: "Dimas", isi: "1× Americano", total: 15000, status: "Diproses" },
  { kode: "KS-0229", nama: "Sari", isi: "2× Matcha Latte, 2× Kentang Goreng", total: 72000, status: "Diproses" },
  { kode: "KS-0228", nama: "Budi", isi: "3× Kopi Susu Senja", total: 54000, status: "Selesai" },
  { kode: "KS-0227", nama: "Ayu", isi: "1× Roti Bakar Cokelat", total: 16000, status: "Selesai" },
  { kode: "KS-0226", nama: "Tono", isi: "1× Americano, 1× Kentang Goreng", total: 29000, status: "Batal" },
];

// Fungsi: diberi status, mengembalikan class warna badge-nya.
function warnaStatus(status) {
  if (status === "Baru") {
    return "text-bg-primary";
  } else if (status === "Diproses") {
    return "text-bg-warning";
  } else if (status === "Selesai") {
    return "text-bg-success";
  } else {
    return "text-bg-secondary";
  }
}

// Fungsi: 52000 → "Rp52.000"
function rupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

const isiTabel = document.querySelector("#isi-tabel");

// admin.js dipasang di tiga halaman, tapi tabel ini hanya ada di admin-pesanan.html.
// Di halaman lain querySelector menghasilkan null, jadi bagian ini dilewati.
// Tanpa if ini, Console di admin.html akan menulis:
//   Cannot set properties of null (setting 'innerHTML')
if (isiTabel !== null) {
  pesanan.forEach(function (p, nomor) {
    // Pesanan batal diredupkan (tantangan pertemuan 7, sekarang otomatis)
    let classBaris = "";
    if (p.status === "Batal") {
      classBaris = "table-secondary";
    }

    isiTabel.innerHTML += `
      <tr class="${classBaris}">
        <td class="font-monospace text-nowrap">${p.kode}</td>
        <td>${p.nama}</td>
        <td class="d-none d-md-table-cell text-body-secondary small">${p.isi}</td>
        <td class="text-end">${rupiah(p.total)}</td>
        <td><span class="badge ${warnaStatus(p.status)}">${p.status}</span></td>
        <td class="text-end">
          <button type="button" class="btn btn-sm btn-outline-secondary tombol-detail"
            data-nomor="${nomor}" data-bs-toggle="modal" data-bs-target="#modalDetail">Detail</button>
        </td>
      </tr>`;
  });

  document.querySelector("#info-jumlah").textContent = "Menampilkan " + pesanan.length + " dari 23 pesanan";
}


// =============================================================
// BANK AKTIVITAS (bila waktu tersisa). Boleh tidak dikerjakan.
// =============================================================

// ☆ Modal Detail sesuai baris yang diklik.
// Setiap tombol Detail membawa data-nomor (0, 1, 2, …) = posisinya di array pesanan.
// querySelectorAll mengambil SEMUA tombol, lalu forEach memasang "saklar" di masing-masing.
// Bootstrap tetap yang membuka modal (data-bs-toggle). Kita hanya mengganti isinya dulu.
document.querySelectorAll(".tombol-detail").forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    const p = pesanan[tombol.dataset.nomor];
    document.querySelector("#judulModalDetail").textContent = "Pesanan " + p.kode;
    document.querySelector("#modalDetail .modal-body").innerHTML = `
      <ul class="list-group list-group-flush">
        <li class="list-group-item">${p.isi}</li>
        <li class="list-group-item d-flex justify-content-between fw-bold">
          <span>Total</span><span>${rupiah(p.total)}</span>
        </li>
      </ul>
      <p class="small text-body-secondary mt-3 mb-0">
        Pemesan: ${p.nama} · Status: <span class="badge ${warnaStatus(p.status)}">${p.status}</span>
      </p>`;
  });
});

// ☆ Ingat pilihan mode gelap walau halaman dimuat ulang atau pindah halaman.
// localStorage = laci kecil di browser yang isinya tidak hilang saat halaman ditutup.
// (Aktifkan dengan menghapus tanda // di depan baris-baris di bawah.)
//
// if (localStorage.getItem("tema") === "dark") {
//   halaman.setAttribute("data-bs-theme", "dark");
//   tombolTema.innerHTML = '<i class="bi bi-sun"></i>';
// }
// tombolTema.addEventListener("click", function () {
//   localStorage.setItem("tema", halaman.getAttribute("data-bs-theme"));
// });
