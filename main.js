import './style.css';
import { obtenirRuta } from './router.js';
import * as servei from './services/incidenciesService.js';
import { Llistat } from './components/Llistat.js';
import { Detall } from './components/Detall.js';
import { Formulari } from './components/Formulari.js';

const app = document.getElementById('app');
let filtre = 'tots';
servei.carregar();

function pintar() {
  const ruta = obtenirRuta();
  let contingut = '';
  if (ruta.tipus === 'llistat') contingut = Llistat(servei.totes(), filtre);
  else if (ruta.tipus === 'nova') contingut = Formulari();
  else if (ruta.tipus === 'detall' || ruta.tipus === 'editar') {
    const inc = servei.buscar(ruta.id);
    if (!inc) contingut = errorVista('Aquesta incidència no existeix.');
    else if (ruta.tipus === 'detall') contingut = Detall(inc);
    else contingut = Formulari(inc);
  } else contingut = errorVista('La pàgina no existeix.');

  app.innerHTML = `
    <div class="contenidor">
      <header class="capcalera"><h1>🔧 Gestor d'Incidències Informàtiques</h1><p>Sistema de gestió d'incidències per al departament d'IT</p></header>
      <nav class="navegacio"><a href="#/incidencies">Inici / Incidències</a> <a href="#/incidencies/nova">Nova incidència</a></nav>
      ${servei.obtenirError() ? `<p class="error-global" role="alert">${escaparError(servei.obtenirError())}</p>` : ''}
      <main>${contingut}</main>
    </div>`;
}
function escaparError(missatge) {
  return String(missatge).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
function errorVista(text) {
  return `<section class="panell"><p>${text}</p><a class="boto" href="#/incidencies">Tornar al llistat</a></section>`;
}
function validar(dades) {
  const errors = {};
  if (!dades.titol.trim()) errors.titol = 'Escriu un títol.';
  if (!dades.descripcio.trim()) errors.descripcio = 'Escriu una descripció.';
  if (!dades.assignat.trim()) errors.assignat = 'Escriu la persona assignada.';
  if (!['obert','en procés','tancat'].includes(dades.estat)) errors.estat = 'Estat incorrecte.';
  if (!['baixa','mitjana','alta'].includes(dades.prioritat)) errors.prioritat = 'Prioritat incorrecta.';
  return errors;
}

// Escoltadors registrats una sola vegada. Serveixen per a totes les vistes.
app.addEventListener('click', event => {
  const boto = event.target.closest('[data-action]');
  if (!boto || !app.contains(boto)) return;
  if (boto.dataset.action === 'netejar') { filtre = 'tots'; pintar(); }
  if (boto.dataset.action === 'eliminar') {
    if (!confirm('Vols eliminar aquesta incidència?')) return;
    const resultat = servei.eliminar(boto.dataset.id);
    if (!resultat.ok) { alert(resultat.error); return; }
    pintar();
  }
});
app.addEventListener('change', event => {
  if (event.target.id === 'filtre-estat') {
    filtre = event.target.value;
    pintar();
  }
});
app.addEventListener('submit', event => {
  if (event.target.id !== 'formulari-incidencia') return;
  event.preventDefault();
  const formulari = event.target;
  const ruta = obtenirRuta();
  const dades = {
    titol: formulari.elements.titol.value.trim(),
    descripcio: formulari.elements.descripcio.value.trim(),
    estat: formulari.elements.estat.value,
    prioritat: formulari.elements.prioritat.value,
    assignat: formulari.elements.assignat.value.trim()
  };
  const errors = validar(dades);
  if (Object.keys(errors).length) {
    const actual = ruta.tipus === 'editar' ? servei.buscar(ruta.id) : null;
    app.querySelector('main').innerHTML = Formulari(actual, errors, dades);
    return;
  }
  let resultat;
  if (ruta.tipus === 'editar') resultat = servei.editar(ruta.id, dades);
  else if (ruta.tipus === 'nova') resultat = servei.crear(dades);
  else return;
  if (!resultat.ok) {
    document.getElementById('error-desar').textContent = resultat.error;
    return;
  }
  location.hash = '#/incidencies/' + encodeURIComponent(ruta.tipus === 'editar' ? ruta.id : resultat.id);
  pintar();
});
window.addEventListener('hashchange', pintar);
if (!location.hash) location.hash = '#/incidencies';
pintar();
