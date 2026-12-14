import { test } from 'node:test';
import assert from 'node:assert/strict';
import { schnitt, einlesen } from '../src/noten.js';

test('Schnitt aus vier Noten', () => {
  assert.equal(schnitt([1, 2, 2, 3]), 2);
});

test('Schnitt wird auf zwei Kommastellen gerundet', () => {
  assert.equal(schnitt([1, 2, 2]), 1.67);
});

test('Leere Liste ergibt einen Fehler', () => {
  assert.throws(() => schnitt([]), /Keine Noten/);
});

test('Note 6 ist ungültig', () => {
  assert.throws(() => schnitt([1, 6]), /Ungültige Note/);
});

test('Eingabe mit Leerzeichen wird eingelesen', () => {
  assert.deepEqual(einlesen(' 1, 2 ,3 '), [1, 2, 3]);
});
