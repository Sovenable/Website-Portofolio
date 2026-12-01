// Pembaca teks PDF sederhana, tanpa paket tambahan.
//
// Dipakai tes untuk memeriksa isi CV publik (mis. tidak ada nomor HP). Hanya
// mendukung PDF dengan teks biasa seperti buatan ReportLab: stream berfilter
// ASCII85 dan/atau Flate, dengan teks di operator Tj dan TJ. Bukan pembaca PDF umum.
import { inflateSync } from 'node:zlib';

/** Mengurai ASCII85 (dengan atau tanpa pembungkus <~ ~>) menjadi Buffer. */
export function ascii85Decode(input) {
  const s = String(input).replace(/^\s*<~/, '').replace(/~>\s*$/, '').replace(/\s+/g, '');
  const keluar = [];
  const tulis = (digit, ambil) => {
    let v = 0;
    for (const d of digit) v = v * 85 + d;
    const bayt = [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
    keluar.push(...bayt.slice(0, ambil));
  };
  let kelompok = [];
  for (const ch of s) {
    if (ch === 'z' && kelompok.length === 0) {
      keluar.push(0, 0, 0, 0);
      continue;
    }
    kelompok.push(ch.charCodeAt(0) - 33);
    if (kelompok.length === 5) {
      tulis(kelompok, 4);
      kelompok = [];
    }
  }
  if (kelompok.length > 1) {
    const ambil = kelompok.length - 1;
    while (kelompok.length < 5) kelompok.push(84);
    tulis(kelompok, ambil);
  }
  return Buffer.from(keluar);
}

// Kode WinAnsi di luar ASCII yang dipakai CV (tanda pisah, kutip).
const WINANSI = { 0x91: '‘', 0x92: '’', 0x93: '“', 0x94: '”', 0x96: '–', 0x97: '—' };

function bukaString(isi) {
  return isi.replace(/\\(?:([0-7]{1,3})|(.))/gs, (_, oktal, ch) => {
    if (oktal) {
      const kode = parseInt(oktal, 8);
      return WINANSI[kode] ?? String.fromCharCode(kode);
    }
    return { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' }[ch] ?? ch;
  });
}

const STRING = String.raw`\((?:\\[^]|[^\\()])*\)`;

function teksDariKonten(konten) {
  const hasil = [];
  const re = new RegExp(String.raw`\[((?:${STRING}|[^\]()])*)\]\s*TJ|(${STRING})\s*(?:Tj|'|")`, 'g');
  for (const m of konten.matchAll(re)) {
    if (m[1] !== undefined) {
      const potongan = [...m[1].matchAll(new RegExp(STRING, 'g'))].map((x) => bukaString(x[0].slice(1, -1)));
      hasil.push(potongan.join(''));
    } else {
      hasil.push(bukaString(m[2].slice(1, -1)));
    }
  }
  return hasil.join(' ');
}

/** Mengembalikan semua teks yang tampil di PDF, dipisah spasi. */
export function pdfText(buf) {
  const mentah = Buffer.from(buf).toString('latin1');
  const bagian = [];
  let pos = 0;
  for (;;) {
    const s = mentah.indexOf('stream', pos);
    if (s < 0) break;
    if (mentah.slice(s - 3, s) === 'end') {
      pos = s + 6;
      continue;
    }
    const awalObj = mentah.lastIndexOf('obj', s);
    const kamus = mentah.slice(awalObj < 0 ? 0 : awalObj, s);
    let awal = s + 6;
    if (mentah[awal] === '\r') awal++;
    if (mentah[awal] === '\n') awal++;
    const akhir = mentah.indexOf('endstream', awal);
    if (akhir < 0) break;
    pos = akhir + 9;

    let data = Buffer.from(mentah.slice(awal, akhir), 'latin1');
    try {
      for (const f of kamus.match(/\/(?:ASCII85Decode|A85|FlateDecode|Fl)\b/g) ?? []) {
        data = /85/.test(f) ? ascii85Decode(data.toString('latin1')) : inflateSync(data);
      }
    } catch {
      continue; // stream bukan teks (gambar, font): lewati
    }
    bagian.push(teksDariKonten(data.toString('latin1')));
  }
  return bagian.filter(Boolean).join(' ');
}
