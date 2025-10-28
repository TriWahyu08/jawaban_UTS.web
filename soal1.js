// (Kode JavaScript ini sama seperti yang sudah diperbaiki sebelumnya)

console.log("Isi data Mahasiswa dengan benar");

// 1. Array untuk menyimpan data mahasiswa
let dataMahasiswa = [];

// 2. Variabel untuk mengambil elemen input form
const form = document.getElementById("data-form");
const inputNama = document.getElementById("input-nama");
const inputNIM = document.getElementById("input-nim");
const inputSemester = document.getElementById("input-semester");
const inputProdi = document.getElementById("input-prodi");
const inputEmail = document.getElementById("input-email");

// 3. Variabel untuk elemen tampilan
const elInfoDataCount = document.getElementById("info-data-count");
const elInfoStatus = document.getElementById("info-status");
const elInfoNama = document.getElementById("info-nama");
const elInfoNIM = document.getElementById("info-nim");
const elInfoProdi = document.getElementById("info-prodi");
const elInfoSemester = document.getElementById("info-semester");
const tabelBody = document.getElementById("tabel-mahasiswa-body");

/**
 * Fungsi ini dibuat untuk memperbarui tampilan kartu informasi submit terakhir.
 * @param {object} data - Objek data mahasiswa yang baru disubmit.
 */
function updateInfoCard(data) {
    elInfoStatus.textContent = "Data Berhasil Disimpan!";
    elInfoNama.textContent = data.namaLengkap;
    elInfoNIM.textContent = data.nim;
    elInfoProdi.textContent = data.programStudi;
    elInfoSemester.textContent = data.semester;
}

/**
 * Fungsi untuk memperbarui jumlah total data mahasiswa.
 */
function updateDataCount() {
    elInfoDataCount.textContent = dataMahasiswa.length;
}

/**
 * Fungsi untuk merender ulang Tabel Mahasiswa.
 */
function renderTable() {
    // sesuai permintaan dibuat untuk Kosongkan isi tabel sebelumnya
    tabelBody.innerHTML = ''; 

    dataMahasiswa.forEach((data, index) => {
        const row = tabelBody.insertRow(); // yg ini untuk Buat baris baru
        
        // Kolom No
        const cellNo = row.insertCell(0);
        cellNo.textContent = index + 1; // menampilkan Nomor urut di dalam tabel

        // Kolom NAMA
        const cellNama = row.insertCell(1);
        cellNama.textContent = data.namaLengkap;

        // Kolom INFO
        const cellInfo = row.insertCell(2);
        cellInfo.innerHTML = `Prodi: <b>${data.programStudi}</b>, Semester: <b>${data.semester}</b>`;
    });
}

/**
 * nanti disini kita mengosongkan form inputan nya.
 */
function resetForm() {
    inputNama.value = '';
    inputNIM.value = '';
    inputSemester.value = '';
    inputProdi.value = ''; 
    inputEmail.value = '';
    
    // Set status info card untuk submit
    const submitTime = new Date().toLocaleTimeString();
    elInfoStatus.textContent = `Data Berhasil Disubmit pada ${submitTime}! Form dikosongkan.`;
}


/**
 * Fungsi utama yang dipanggil saat tombol "KIRIM DATA" diklik.
 * @param {Event} event - Event submit form.
 */
function submitData(event) {
    // Mencegah refresh halaman (perilaku default submit form)
    event.preventDefault(); 
    
    // 1. Ambil nilai dari input
    const dataInput = {
        namaLengkap: inputNama.value,
        nim: inputNIM.value,
        semester: inputSemester.value,
        programStudi: inputProdi.value,
        email: inputEmail.value,
        // Tambahkan timestamp untuk menunjukkan waktu submit
        timestamp: new Date().toISOString() 
    };

    // disini kita buat Validasi sederhana (jadi nantinya kita harus memastikan semua fiel terisi)
    if (!dataInput.namaLengkap || !dataInput.nim || !dataInput.semester || !dataInput.programStudi || !dataInput.email) {
        alert("Mohon isi semua data dengan lengkap!");
        return;
    }

    // 2. Data ditampilkan di console
    console.log("--- Data Submit Baru ---");
    console.log("1. Data ditampilkan di console:", dataInput);

    // 3. Data disimpan di Array
    dataMahasiswa.push(dataInput);
    console.log("2. Data disimpan di Array. Total data:", dataMahasiswa.length);

    // 4. untuk bagian Jumlah data  & Tampilan Kartu Informasi 
    updateDataCount();
    updateInfoCard(dataInput); 
    console.log("3. Jumlah data di-update & Kartu informasi diperbarui.");

    renderTable();

    // 6. Form akan kembali kosong
    resetForm();
    console.log("4. Form kembali kosong.");
}

// 4. Menangkap klik tombol/submit form
form.addEventListener('submit', submitData);

// Inisialisasi tampilan awal
updateDataCount();
renderTable();