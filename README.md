# LinguaSteps · Chapter 01

Proyek latihan React + Vite + TypeScript + Tailwind CSS 4 untuk WSL Ubuntu. Jalankan dari folder yang memuat package.json. Tidak memerlukan Apache, MySQL, atau akun Supabase.

## 1. Siapkan WSL

Unduh ZIP ke Downloads Windows. Buka Ubuntu dan jalankan perintah berikut. Jika Downloads ada di OneDrive atau kamu memakai terminal lain, sesuaikan lokasi ZIP. Gunakan folder tujuan baru agar tidak menimpa pekerjaan lama.

```bash
sudo apt update
sudo apt install -y unzip git curl ca-certificates
mkdir -p ~/MyProjek/React
cd ~/MyProjek/React
WIN_HOME=$(wslpath "$(cmd.exe /c 'echo %USERPROFILE%' 2>/dev/null | tr -d '\r')")
unzip -n "$WIN_HOME/Downloads/LinguaSteps-Chapter01.zip"
cd linguasteps
node -v
npm -v
```

Gunakan Node.js 24 di Ubuntu. Jika sudah terpasang, langsung ke bagian 2. Jika sudah punya nvm, jalankan `nvm install 24` dan `nvm use 24`. Jika belum, instal nvm dari repositori resminya.

```bash
git clone --branch v0.40.3 --depth 1 https://github.com/nvm-sh/nvm.git "$HOME/.nvm"
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm install 24
nvm use 24
printf '\nexport NVM_DIR="$HOME/.nvm"\n[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"\n' >> ~/.bashrc
which node
```

Jalankan blok instalasi sekali saja. Jika direktori .nvm sudah ada, gunakan instalasi yang ada. Pastikan lokasi node berada di Linux. Hindari menjalankan npm dengan sudo.

## 2. Jalankan aplikasi

```bash
npm ci
npm test
npm run build
npm run dev
```

npm ci memasang versi yang dicatat dalam package-lock.json. npm test menguji data soal dan penilaian. Build memeriksa tipe lalu menghasilkan dist. Vite menampilkan alamat lokal yang bisa kamu buka di browser Windows, biasanya http://localhost:5173. Gunakan alamat yang ditampilkan terminal jika port berbeda. Hentikan dengan Ctrl+C. Untuk sesi selanjutnya cukup masuk ke folder dan jalankan npm run dev.

## 3. Ikuti alur program

1. index.html menyediakan tempat untuk React. src/main.tsx memasang App ke elemen root.
2. src/App.tsx mengatur halaman, bahasa, tema dan riwayat lokal. Ganti nilai brand di bagian atas untuk mengganti nama. Ubah juga judul awal di index.html.
3. src/Quiz.tsx mengatur pilihan pengguna dengan useState. Saat pilihan berubah, React memperbarui tampilan. Coba cari setPicks dan ikuti sampai grade dipanggil.
4. src/model.ts berisi tipe data serta fungsi penilaian dan progres. Akurasi menghitung semua jawaban termasuk remedial. Satu topik tuntas jika meraih minimal 80% dalam satu latihan lengkap. Dengan tiga soal, perlu tiga benar.
5. src/style.css mengatur warna, ukuran layar dan navigasi. Utilitas Tailwind memakai awalan tw, misalnya tw:gap-5, agar tidak bertabrakan dengan kelas desain awal.
6. src/lessons.json memuat 4 topik dan 12 soal. answer memakai indeks 0 untuk A hingga 3 untuk D. Isi reason.id dan reason.en. Urutan topik dipakai riwayat lokal, jadi tambahkan topik baru di akhir.

## 4. Praktik pertama

Buka folder di VS Code dengan perintah `code .` jika integrasi WSL tersedia. Ganti teks sambutan di App.tsx untuk kedua bahasa. Simpan dan lihat perubahan di browser. Kemudian coba ubah warna tombol utama pada .primary di style.css. Jangan mengedit dist karena akan dibuat ulang.

Buka Latihan, pilih Subject-Verb Agreement, lalu pilih A, B, C. Hasil seharusnya 2/3. Ulangi kesalahan dengan B. Statistik menjadi 3 benar dari 4 jawaban. Muat ulang halaman dan periksa statistik. Uji juga tombol ID, tema dan mode CBT. Gunakan mode perangkat pada browser untuk membandingkan lebar 390, 768 dan 1366 piksel.

## 5. Catat perubahan dengan Git

ZIP tidak menyertakan riwayat Git. Di folder proyek jalankan langkah ini sebelum mengerjakan latihan perubahan kode bila ingin menyimpan versi awal.

```bash
git init -b main
git add .
git status
git commit -m "chore: set up responsive LinguaSteps starter"
```

Jika Git meminta identitas, atur git config user.name dan git config user.email untuk repositori ini menggunakan identitas GitHub pilihanmu. Pastikan node_modules, dist dan berkas rahasia tidak ikut commit. Belum ada remote GitHub atau deployment otomatis.

## Batas versi awal

Gunakan mode tamu. Riwayat tersimpan di localStorage untuk browser dan alamat yang sama selama penyimpanan diizinkan. Menghapus data situs juga menghapus riwayat. Kuis yang belum dikirim akan hilang saat keluar dari halaman latihan. Hindari berpindah topik sebelum mengirim jawaban. Belum ada login aktif, sinkronisasi, admin, atau simulasi resmi. Soal untuk latihan mandiri.
