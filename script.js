// ==============================
// FITUR 1: DARK MODE TOGGLE
// ==============================

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

darkToggleBtn.addEventListener('click', function() {
  // Toggle class dark-mode di body
  body.classList.toggle('dark-mode');

  // Cek apakah dark mode sekarang aktif
  const isDarkMode = body.classList.contains('dark-mode');

  // Update teks tombol
  if (isDarkMode) {
    darkToggleBtn.textContent = '☀️ Light Mode';
  } else {
    darkToggleBtn.textContent = '🌙 Dark Mode';
  }
});

    // --- 2. FITUR 2: COUNTER ---
    let count = 0;
    const angkaDisplay = document.querySelector('#angka-counter');
    const pesanDisplay = document.querySelector('#counter-pesan');
    const btnTambah = document.querySelector('#btn-tambah');
    const btnKurang = document.querySelector('#btn-kurang');

    // Fungsi Update Pesan & Warna (Bonus)
    function updatePesan(n) {
        if (!pesanDisplay || !angkaDisplay) return; // Jaga-jaga kalau elemen tidak ada

        if (n === 0) {
            pesanDisplay.textContent = 'Yuk mulai minum air!';
            angkaDisplay.style.color = '#ffffff'; 
        } else if (n < 4) {
            pesanDisplay.textContent = 'Kurang minum nih...';
            angkaDisplay.style.color = '#ff4d4d'; // Merah
        } else if (n < 8) {
            pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
            angkaDisplay.style.color = '#ffd700'; // Emas
        } else {
            pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';
            angkaDisplay.style.color = '#00ff88'; // Hijau
        }
    }

    // Logika Tombol Tambah
    if (btnTambah) {
        btnTambah.addEventListener('click', function() {
            count++;
            angkaDisplay.textContent = count;
            updatePesan(count);
        });
    }

    // Logika Tombol Kurang
    if (btnKurang) {
        btnKurang.addEventListener('click', function() {
            if (count > 0) {
                count--;
                angkaDisplay.textContent = count;
                updatePesan(count);
            }
        });
    }

    // --- 3. FITUR BONUS: RESET ---
    const btnReset = document.querySelector('#btn-reset');
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            count = 0;
            angkaDisplay.textContent = count;
            updatePesan(count);
        });
    }

    // ==============================
// FITUR 3: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-name');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
  formFeedback.textContent = teks;
  formFeedback.className = 'feedback ' + tipe; // set class
}

function isEmailValid(email) {
  // Regex sederhana untuk cek format email
  return email.includes('@') && email.includes('.');
}

btnKirim.addEventListener('click', function() {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  // Validasi: field kosong
  if (nama === '' || email === '' || pesan === '') {
    tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
    return; // stop eksekusi di sini
  }

  // Validasi: format email
  if (!isEmailValid(email)) {
    tampilkanPesan('⚠️ Format email tidak valid! Contoh: nama@email.com', 'error');
    return;
  }

  // Jika semua valid
  tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');

  // Kosongkan form setelah berhasil
  inputNama.value = '';
  inputEmail.value = '';
  inputPesan.value = '';
});

