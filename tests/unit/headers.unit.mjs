// Tes unit untuk vercel.json: header keamanan yang dipasang Vercel di semua halaman.
// Header ini tidak ada di `astro preview`, jadi yang diuji adalah konfigurasinya;
// keberadaannya di situs asli dicek dengan `curl -I` setelah pratinjau terbit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
const rule = config.headers?.find((h) => h.source === '/(.*)');
const headers = Object.fromEntries((rule?.headers ?? []).map((h) => [h.key, h.value]));

test('ada aturan header untuk semua path (/(.*))', () => {
  assert.ok(rule, 'vercel.json harus punya headers[].source === "/(.*)"');
});

test('X-Content-Type-Options: nosniff', () => {
  assert.equal(headers['X-Content-Type-Options'], 'nosniff');
});

test('Referrer-Policy: strict-origin-when-cross-origin', () => {
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
});

test('X-Frame-Options: DENY', () => {
  assert.equal(headers['X-Frame-Options'], 'DENY');
});

test('Permissions-Policy mematikan kamera, mikrofon, dan geolokasi', () => {
  const policy = headers['Permissions-Policy'] ?? '';
  for (const fitur of ['camera=()', 'microphone=()', 'geolocation=()']) {
    assert.ok(policy.includes(fitur), `Permissions-Policy harus memuat ${fitur}`);
  }
});

test('vercel.json tidak mengalihkan atau menulis ulang apa pun (situs statis)', () => {
  assert.equal(config.redirects, undefined);
  assert.equal(config.rewrites, undefined);
});
