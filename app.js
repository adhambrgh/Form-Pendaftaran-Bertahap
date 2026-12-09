const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RE_TELEPON = /^08\d{8,11}$/;
const RE_KODEPOS = /^\d{5}$/;

export function validasiLangkah(langkah, data) {
  const err = {};
  if (langkah === 1) {
    const nama = (data.nama ?? '').trim();
    if (nama === '') err.nama = 'Nama wajib diisi';
    else if (nama.length < 3) err.nama = 'Nama minimal 3 karakter';

    const email = (data.email ?? '').trim();
    if (email === '') err.email = 'Email wajib diisi';
    else if (!RE_EMAIL.test(email)) err.email = 'Format email tidak valid';

    const telepon = (data.telepon ?? '').trim();
    if (telepon === '') err.telepon = 'Nomor telepon wajib diisi';
    else if (!RE_TELEPON.test(telepon))
      err.telepon = 'Nomor telepon harus angka, diawali 08, panjang 10-13 digit';
  } else if (langkah === 2) {
    const kota = (data.kota ?? '').trim();
    if (kota === '') err.kota = 'Kota wajib diisi';

    const kodePos = (data.kode_pos ?? '').trim();
    if (kodePos === '') err.kode_pos = 'Kode pos wajib diisi';
    else if (!RE_KODEPOS.test(kodePos)) err.kode_pos = 'Kode pos harus tepat 5 digit angka';
  }
  return err;
}

if (typeof document !== 'undefined') {
  const state = {
    langkah: 1,
    data: { nama: '', email: '', telepon: '', kota: '', kode_pos: '' },
    selesai: false,
  };

  const fieldsByStep = {
    1: ['nama', 'email', 'telepon'],
    2: ['kota', 'kode_pos'],
  };

  const form = document.getElementById('form');
  const indikator = document.getElementById('indikator');
  const sections = { 1: document.getElementById('langkah-1'), 2: document.getElementById('langkah-2'), 3: document.getElementById('langkah-3') };
  const ringkasan = document.getElementById('ringkasan');
  const hasil = document.getElementById('hasil');
  const hasilJson = document.getElementById('hasil-json');
  const btnKembali = document.getElementById('kembali');
  const btnLanjut = document.getElementById('lanjut');
  const btnKirim = document.getElementById('kirim');
  const btnDaftarLagi = document.getElementById('daftar-lagi');

  function showError(field, pesan) {
    const slot = document.getElementById(`err-${field}`);
    if (slot) slot.textContent = pesan ?? '';
    const input = document.getElementById(field);
    if (input) {
      if (pesan) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function bersihkanError() {
    for (const f of ['nama', 'email', 'telepon', 'kota', 'kode_pos']) showError(f, '');
  }

  function bacaForm() {
    for (const f of ['nama', 'email', 'telepon', 'kota', 'kode_pos']) {
      state.data[f] = document.getElementById(f).value;
    }
  }

  function isiForm() {
    for (const f of ['nama', 'email', 'telepon', 'kota', 'kode_pos']) {
      document.getElementById(f).value = state.data[f];
    }
  }

  function renderRingkasan() {
    ringkasan.replaceChildren(
      ...Object.entries({
        Nama: state.data.nama,
        Email: state.data.email,
        Telepon: state.data.telepon,
        Kota: state.data.kota,
        'Kode Pos': state.data.kode_pos,
      }).map(([k, v]) => {
        const row = document.createElement('div');
        row.className = 'ringkas-baris';
        row.innerHTML = `<span>${k}</span><strong>${v}</strong>`;
        return row;
      }),
    );
  }

  function render() {
    indikator.textContent = `Langkah ${state.langkah} / 3`;

    for (const n of [1, 2, 3]) sections[n].hidden = n !== state.langkah;

    form.hidden = state.selesai;
    hasil.hidden = !state.selesai;

    btnKembali.hidden = state.langkah === 1 || state.selesai;
    btnLanjut.hidden = state.langkah === 3 || state.selesai;
    btnKirim.hidden = state.langkah !== 3 || state.selesai;

    if (state.langkah === 3) renderRingkasan();
  }

  function lanjut() {
    bacaForm();
    bersihkanError();
    const err = validasiLangkah(state.langkah, state.data);
    const fields = fieldsByStep[state.langkah] ?? [];
    let pertama = null;
    for (const f of fields) {
      if (err[f]) {
        showError(f, err[f]);
        if (!pertama) pertama = f;
      }
    }
    if (pertama) {
      document.getElementById(pertama).focus();
      return;
    }
    state.langkah += 1;
    render();
  }

  function kembali() {
    bacaForm();
    bersihkanError();
    state.langkah -= 1;
    render();
  }

  function kirim() {
    state.selesai = true;
    hasilJson.textContent = JSON.stringify(state.data, null, 2);
    render();
  }

  function daftarLagi() {
    state.langkah = 1;
    state.selesai = false;
    state.data = { nama: '', email: '', telepon: '', kota: '', kode_pos: '' };
    isiForm();
    bersihkanError();
    render();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.langkah === 3) kirim();
    else lanjut();
  });
  btnLanjut.addEventListener('click', lanjut);
  btnKembali.addEventListener('click', kembali);
  btnDaftarLagi.addEventListener('click', daftarLagi);

  isiForm();
  render();
}
