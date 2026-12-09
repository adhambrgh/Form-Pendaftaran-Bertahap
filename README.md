# Form Pendaftaran Bertahap

Form pendaftaran tiga langkah (data diri, alamat, ringkasan) lengkap dengan validasi. HTML/CSS/JS murni, tanpa framework dan tanpa backend.

## Jalanin

Buka `index.html` langsung di browser, atau lewat server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Alurnya:
1. **Data Diri**: nama lengkap, email, nomor telepon.
2. **Alamat**: kota, kode pos.
3. **Ringkasan**: semua data ditampilkan, lalu tekan Kirim.

Nggak bisa lanjut langkah kalau masih ada isian yang salah. Pesan error muncul tepat di bawah isiannya. Tombol Kembali nggak menghapus data yang sudah diisi. Setelah Kirim, tampil pesan sukses plus data dalam format JSON, dan ada tombol "Daftar lagi" buat mulai dari awal.

Indikator `Langkah 1 / 3` dan seterusnya selalu kelihatan di atas.

## Test

```bash
node test.js
```

Test-nya assert biasa, bukan framework. Kalau muncul `SEMUA TEST LULUS` berarti aturan validasinya aman.

## Aturan validasi

- Nama: wajib, minimal 3 karakter.
- Email: wajib, harus berformat email yang valid.
- Nomor telepon: wajib, hanya angka, diawali `08`, panjang 10-13 digit.
- Kota: wajib.
- Kode pos: wajib, tepat 5 digit angka.

## Kenapa diputusin gini

Beberapa hal yang saya putusin sendiri pas ngerjain:

- Validasi email pakai pola sederhana `^[^\s@]+@[^\s@]+\.[^\s@]+$`. Cukup buat ngecek format dasar, nggak sampe validasi DNS atau TLD.
- Nomor telepon dicek pakai pola `^08` diikuti 8-11 digit, jadi totalnya 10-13 digit, sesuai aturan soal.
- Kode pos harus persis 5 digit angka.
- Validasi cuma ngecek field di langkah yang sedang aktif. Jadi langkah 1 nggak ikut menilai kota/kode pos, dan sebaliknya.
- Kalau Lanjut ketemu isian salah, fokus otomatis pindah ke isian pertama yang bermasalah, biar enak dipakai pakai keyboard.
- Data yang sudah diisi nggak hilang pas Kembali, karena semua nilai disimpan di satu objek state.
- Setelah Kirim, cuma tampil JSON di layar (nggak dikirim ke server mana pun), sesuai soal.
- Tombol "Daftar lagi" nge-reset form balik ke langkah 1 dengan isian kosong.
- Font pakai Poppins dari Google Fonts, dengan fallback ke font sistem kalau gagal dimuat.

## Isi folder

`index.html` halamannya, `styles.css` tampilannya, `app.js` aturan validasi + alur langkah, `test.js` buat ngetes validasi, sama README ini.
