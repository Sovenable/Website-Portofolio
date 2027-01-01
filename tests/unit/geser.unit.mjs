import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kartuSebelah, kartuTerdekat } from '../../src/scripts/geser.ts';

const awal = [0, 500, 1000, 1500]; // empat kartu
const maks = 900; // ujung baris, sebelum awal kartu ketiga

test('lepas tarikan: berhenti di kartu terdekat, tidak lewat ujung', () => {
  assert.equal(kartuTerdekat(120, awal, maks), 0);
  assert.equal(kartuTerdekat(430, awal, maks), 500);
  assert.equal(kartuTerdekat(5000, awal, maks), 900);
  assert.equal(kartuTerdekat(-300, awal, maks), 0);
});

test('panah: satu kartu per tekan, berhenti di ujung', () => {
  assert.equal(kartuSebelah(0, 1, awal, maks), 500);
  assert.equal(kartuSebelah(500, 1, awal, maks), 900);
  assert.equal(kartuSebelah(900, 1, awal, maks), 900);
  assert.equal(kartuSebelah(900, -1, awal, maks), 500);
  assert.equal(kartuSebelah(0, -1, awal, maks), 0);
});
