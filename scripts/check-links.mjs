// Cek semua link keluar di hasil build (Task 9).
//
//   npm run build
//   npm run check-links            (membaca folder dist/)
//
// Status 404/410/5xx atau tidak terjangkau = gagal (exit 1).
// Situs yang menolak bot (LinkedIn, Coursera, Figma sering membalas 401/403/429/999)
// dicetak sebagai "cek manual": buka sendiri di browser, bukan tanda link rusak.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_HOST = 'portofolio-fakhrinur.vercel.app';
const TIMEOUT_MS = 10_000;
const MANUAL = new Set([401, 403, 429, 999]);

async function minta(fetchFn, url, method, timeoutMs) {
  const pembatal = new AbortController();
  const timer = setTimeout(() => pembatal.abort(), timeoutMs);
  try {
    const res = await fetchFn(url, {
      method,
      redirect: 'follow',
      signal: pembatal.signal,
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; cek-link-portofolio)' },
    });
    try {
      await res.body?.cancel?.();
    } catch {
      // isi respons tidak dibutuhkan
    }
    return res.status;
  } catch {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

async function statusDari(fetchFn, url, timeoutMs) {
  const head = await minta(fetchFn, url, 'HEAD', timeoutMs);
  if (head >= 200 && head < 400) return head;
  // Sebagian server menolak HEAD padahal halamannya ada.
  return minta(fetchFn, url, 'GET', timeoutMs);
}

/** Mengecek tiap URL unik. Hasil berurutan sesuai kemunculan pertama; galat jaringan = status 0. */
export async function checkLinks(urls, { fetchFn = fetch, timeoutMs = TIMEOUT_MS, concurrency = 5 } = {}) {
  const unik = [...new Set(urls)];
  const hasil = new Array(unik.length);
  let berikutnya = 0;
  async function pekerja() {
    while (berikutnya < unik.length) {
      const i = berikutnya++;
      hasil[i] = { url: unik[i], status: await statusDari(fetchFn, unik[i], timeoutMs) };
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, unik.length) }, pekerja));
  return hasil;
}

/** 'ok' | 'manual' (situs mungkin menolak bot) | 'gagal'. */
export function classify(status) {
  if (status >= 200 && status < 400) return 'ok';
  if (MANUAL.has(status)) return 'manual';
  return 'gagal';
}

function semuaHtml(dir) {
  const hasil = [];
  for (const nama of readdirSync(dir)) {
    const jalur = join(dir, nama);
    if (statSync(jalur).isDirectory()) hasil.push(...semuaHtml(jalur));
    else if (nama.endsWith('.html')) hasil.push(jalur);
  }
  return hasil;
}

/** Link http(s) ke luar situs dari semua .html di `dir`, tanpa duplikat, terurut. */
export function collectLinks(dir) {
  const ditemukan = new Set();
  for (const berkas of semuaHtml(dir)) {
    const html = readFileSync(berkas, 'utf8');
    for (const [, href] of html.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
      const url = href.replaceAll('&amp;', '&');
      if (new URL(url).hostname !== SITE_HOST) ditemukan.add(url);
    }
  }
  return [...ditemukan].sort();
}

async function main() {
  const dir = process.argv[2] ?? 'dist';
  let links;
  try {
    links = collectLinks(dir);
  } catch {
    console.error(`Folder "${dir}" tidak ada. Jalankan "npm run build" dulu.`);
    process.exit(1);
  }
  console.log(`Mengecek ${links.length} link keluar dari ${dir}/ ...\n`);
  const hasil = await checkLinks(links);
  const label = { ok: 'OK    ', manual: 'MANUAL', gagal: 'GAGAL ' };
  for (const { url, status } of hasil) console.log(`${label[classify(status)]} ${String(status).padStart(3)}  ${url}`);
  const gagal = hasil.filter((h) => classify(h.status) === 'gagal');
  const manual = hasil.filter((h) => classify(h.status) === 'manual');
  console.log(`\n${hasil.length - gagal.length - manual.length} OK, ${manual.length} perlu cek manual, ${gagal.length} gagal.`);
  if (manual.length) console.log('MANUAL: situs menolak bot. Buka link-nya sendiri di browser untuk memastikan.');
  process.exit(gagal.length ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
