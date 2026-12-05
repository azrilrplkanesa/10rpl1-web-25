// Mengatur tema website
const themeButton = document.getElementById("themeButton");

if (themeButton) {
  if (localStorage.getItem("tema") === "gelap") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
  }

  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const gelap = document.body.classList.contains("dark-mode");

    localStorage.setItem("tema", gelap ? "gelap" : "terang");
    themeButton.textContent = gelap ? "☀️" : "🌙";
  });
}

// Menyimpan data form biodata
const biodataForm = document.getElementById("biodataForm");

if (biodataForm) {
  biodataForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const jenisKelamin = document.querySelector('input[name="jk"]:checked');

    if (!jenisKelamin) {
      alert("Silakan pilih jenis kelamin.");
      return;
    }

    const biodata = {
      nama: document.getElementById("nama").value,
      alamat: document.getElementById("alamat").value,
      jurusan: document.getElementById("jurusan").value,
      jk: jenisKelamin.value,
      tinggi: document.getElementById("tinggi").value,
      berat: document.getElementById("berat").value,
      hobi: document.getElementById("hobi").value,
      hp: document.getElementById("hp").value,
    };

    localStorage.setItem("biodata", JSON.stringify(biodata));

    alert("Biodata berhasil disimpan!");
    window.location.href = "hasil_biodata.html";
  });
}

// Menampilkan hasil biodata
const hasilBiodata = document.getElementById("hasilBiodata");

if (hasilBiodata) {
  const data = JSON.parse(localStorage.getItem("biodata"));

  hasilBiodata.textContent = "";

  if (data) {
    const daftar = [
      ["Nama Lengkap", data.nama],
      ["Alamat", data.alamat],
      ["Jurusan", data.jurusan],
      ["Jenis Kelamin", data.jk],
      ["Tinggi Badan", data.tinggi + " cm"],
      ["Berat Badan", data.berat + " kg"],
      ["Hobi", data.hobi],
      ["Nomor HP", data.hp],
    ];

    daftar.forEach(function (item) {
      const baris = document.createElement("div");
      baris.className = "result-item";

      const label = document.createElement("strong");
      label.textContent = item[0];

      const isi = document.createElement("p");
      isi.textContent = item[1] || "-";

      baris.append(label, isi);
      hasilBiodata.appendChild(baris);
    });
  } else {
    hasilBiodata.textContent = "Belum ada biodata yang disimpan.";
  }
}
