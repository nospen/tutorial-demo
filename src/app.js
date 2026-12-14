import { schnitt, einlesen } from './noten.js';

document.getElementById('rechnen').addEventListener('click', () => {
  const ausgabe = document.getElementById('ergebnis');
  try {
    const wert = schnitt(einlesen(document.getElementById('noten').value));
    ausgabe.textContent = `Dein Schnitt: ${wert}`;
  } catch (fehler) {
    ausgabe.textContent = fehler.message;
  }
});
