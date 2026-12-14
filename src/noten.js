// Berechnet den Notendurchschnitt (österreichische Noten 1 bis 5).
export function schnitt(noten) {
  if (noten.length === 0) throw new Error('Keine Noten angegeben');
  for (const n of noten) {
    if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error(`Ungültige Note: ${n}`);
  }
  const summe = noten.reduce((a, b) => a + b, 0);
  return Math.round((summe / noten.length) * 100) / 100;
}

// Wandelt eine Eingabe wie "1, 2, 2, 3" in eine Liste von Zahlen um.
export function einlesen(text) {
  return text.split(',').map((s) => s.trim()).filter((s) => s !== '').map(Number);
}
