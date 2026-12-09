import { validasiLangkah } from './app.js';

let gagal = 0;
function check(label, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (!ok) gagal++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${ok ? '' : `\n      expected: ${JSON.stringify(expected)}\n      actual:   ${JSON.stringify(actual)}`}`);
}

const valid = {
  nama: 'Budi Santoso',
  email: 'budi@mail.com',
  telepon: '081234567890',
  kota: 'Malang',
  kode_pos: '65145',
};

check('data valid langkah 1 -> tanpa error', {}, validasiLangkah(1, valid));
check('data valid langkah 2 -> tanpa error', {}, validasiLangkah(2, valid));

check('nama kurang dari 3 karakter', { nama: 'Nama minimal 3 karakter' }, validasiLangkah(1, { ...valid, nama: 'Bu' }));
check('nama kosong', { nama: 'Nama wajib diisi' }, validasiLangkah(1, { ...valid, nama: '   ' }));

check('email tanpa domain', { email: 'Format email tidak valid' }, validasiLangkah(1, { ...valid, email: 'budi@' }));
check('email tanpa at', { email: 'Format email tidak valid' }, validasiLangkah(1, { ...valid, email: 'budimail.com' }));

check('telepon bukan angka', { telepon: 'Nomor telepon harus angka, diawali 08, panjang 10-13 digit' }, validasiLangkah(1, { ...valid, telepon: 'abcdefghij' }));
check('telepon tidak diawali 08', { telepon: 'Nomor telepon harus angka, diawali 08, panjang 10-13 digit' }, validasiLangkah(1, { ...valid, telepon: '091234567890' }));
check('telepon kepanjangan (14 digit)', { telepon: 'Nomor telepon harus angka, diawali 08, panjang 10-13 digit' }, validasiLangkah(1, { ...valid, telepon: '08123456789012' }));

check('kota kosong', { kota: 'Kota wajib diisi' }, validasiLangkah(2, { ...valid, kota: '' }));
check('kode pos 4 digit', { kode_pos: 'Kode pos harus tepat 5 digit angka' }, validasiLangkah(2, { ...valid, kode_pos: '6514' }));
check('kode pos ada huruf', { kode_pos: 'Kode pos harus tepat 5 digit angka' }, validasiLangkah(2, { ...valid, kode_pos: '6514x' }));

check('langkah 1 tidak menilai field langkah 2', {}, validasiLangkah(1, { nama: 'Budi', email: 'a@b.co', telepon: '081234567890', kota: '', kode_pos: '' }));
check('langkah 2 tidak menilai field langkah 1', {}, validasiLangkah(2, { nama: '', email: '', telepon: '', kota: 'Malang', kode_pos: '65145' }));

check('langkah 3 tanpa validasi', {}, validasiLangkah(3, {}));

console.log(gagal === 0 ? '\nSEMUA TEST LULUS' : `\n${gagal} TEST GAGAL`);
process.exit(gagal === 0 ? 0 : 1);
