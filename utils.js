// Evita interpretar com HTML el text que ve de les incidències.
export function escapar(valor) {
  return String(valor ?? '')
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
export function nomEstat(estat) {
  return ({ 'obert': 'Obert', 'en procés': 'En Procés', 'tancat': 'Tancat' })[estat] || estat;
}
export function classeEstat(estat) {
  return ({ 'obert': 'obert', 'en procés': 'proces', 'tancat': 'tancat' })[estat] || '';
}
