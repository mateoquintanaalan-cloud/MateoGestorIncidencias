// Aquest fitxer guarda i consulta les dades.
const CLAU = 'gestor-incidencies-ia2';
const inicials = [
  { id: 'inc-1', titol: "Error d'inici de sessió", descripcio: 'Els usuaris no poden iniciar sessió al sistema', estat: 'obert', prioritat: 'alta', dataCreacio: '2026-10-21', assignat: 'Joan García' },
  { id: 'inc-2', titol: 'Problema amb impressora', descripcio: 'No imprimeix documents PDF.', estat: 'en procés', prioritat: 'mitjana', dataCreacio: '2026-10-22', assignat: 'Maria López' },
  { id: 'inc-3', titol: 'Actualització de software', descripcio: "Cal actualitzar l'antivirus.", estat: 'en procés', prioritat: 'baixa', dataCreacio: '2026-10-23', assignat: 'Pere Martínez' },
  { id: 'inc-4', titol: 'Canvi de monitor', descripcio: 'El monitor mostra línies estranyes.', estat: 'obert', prioritat: 'mitjana', dataCreacio: '2026-10-24', assignat: 'Anna Torres' },
  { id: 'inc-5', titol: 'Recuperació de fitxers', descripcio: "S'han esborrat fitxers importants.", estat: 'tancat', prioritat: 'alta', dataCreacio: '2026-10-25', assignat: 'Carlos Ruiz' }
];
let incidencies = [];
let errorDades = '';
const estats = ['obert', 'en procés', 'tancat'];
const prioritats = ['baixa', 'mitjana', 'alta'];

function esValida(inc) {
  return inc && typeof inc.id === 'string' && typeof inc.titol === 'string' &&
    typeof inc.descripcio === 'string' && typeof inc.assignat === 'string' &&
    typeof inc.dataCreacio === 'string' && estats.includes(inc.estat) && prioritats.includes(inc.prioritat);
}

export function carregar() {
  errorDades = '';
  try {
    const text = localStorage.getItem(CLAU);
    if (text === null) {
      incidencies = inicials.map(inc => ({ ...inc }));
      // Si no es pot desar, avisem i no anunciem cap desament correcte.
      localStorage.setItem(CLAU, JSON.stringify(incidencies));
    } else {
      const dades = JSON.parse(text);
      if (!Array.isArray(dades) || !dades.every(esValida) || new Set(dades.map(x => x.id)).size !== dades.length) {
        throw new Error('Les dades desades no tenen un format vàlid.');
      }
      incidencies = dades;
    }
  } catch (err) {
    incidencies = [];
    errorDades = 'No hem pogut carregar les incidències: ' + err.message + ' No es modificaran les dades desades.';
  }
}
export function obtenirError() { return errorDades; }
export function totes() { return [...incidencies]; }
export function buscar(id) { return incidencies.find(inc => inc.id === id); }

function guardar(canvi) {
  if (errorDades) return { ok: false, error: errorDades };
  try {
    localStorage.setItem(CLAU, JSON.stringify(canvi));
    incidencies = canvi;
    return { ok: true };
  } catch (err) {
    return { ok: false, error: 'No s’han pogut desar els canvis: ' + err.message };
  }
}
export function crear(dades) {
  const nova = { ...dades, id: crypto.randomUUID(), dataCreacio: new Date().toISOString().slice(0, 10) };
  const resultat = guardar([...incidencies, nova]);
  return { ...resultat, id: nova.id };
}
export function editar(id, dades) {
  if (!buscar(id)) return { ok: false, error: 'La incidència no existeix.' };
  return guardar(incidencies.map(inc => inc.id === id ? { ...inc, ...dades } : inc));
}
export function eliminar(id) {
  if (!buscar(id)) return { ok: false, error: 'La incidència no existeix.' };
  return guardar(incidencies.filter(inc => inc.id !== id));
}
