import { escapar } from './utils.js';
export function Formulari(inc = null, errors = {}, valors = null) {
  const edicio = inc !== null;
  const dades = valors || inc || { titol: '', descripcio: '', estat: 'obert', prioritat: 'mitjana', assignat: '' };
  const camp = (nom, etiqueta, tipus = 'input') => `
    <label for="${nom}">${etiqueta}</label>
    ${tipus === 'textarea' ? `<textarea id="${nom}" name="${nom}" rows="4">${escapar(dades[nom])}</textarea>` : `<input id="${nom}" name="${nom}" value="${escapar(dades[nom])}">`}
    ${errors[nom] ? `<small class="error">${escapar(errors[nom])}</small>` : ''}`;
  const opcio = (valor, etiqueta, nom) => `<option value="${escapar(valor)}" ${dades[nom] === valor ? 'selected' : ''}>${etiqueta}</option>`;
  return `<section class="panell formulari">
    <h2>${edicio ? 'Editar incidència' : 'Nova incidència'}</h2>
    <form id="formulari-incidencia" novalidate>
      ${camp('titol', 'Títol')}
      ${camp('descripcio', 'Descripció', 'textarea')}
      <label for="estat">Estat</label>
      <select name="estat" id="estat">${opcio('obert','Obert','estat')}${opcio('en procés','En Procés','estat')}${opcio('tancat','Tancat','estat')}</select>
      ${errors.estat ? `<small class="error">${escapar(errors.estat)}</small>` : ''}
      <label for="prioritat">Prioritat</label>
      <select name="prioritat" id="prioritat">${opcio('baixa','Baixa','prioritat')}${opcio('mitjana','Mitjana','prioritat')}${opcio('alta','Alta','prioritat')}</select>
      ${errors.prioritat ? `<small class="error">${escapar(errors.prioritat)}</small>` : ''}
      ${camp('assignat', 'Persona assignada')}
      <div id="error-desar" class="error" role="alert"></div>
      <div class="botons"><button class="boto" type="submit">Desar</button>
      <a class="boto gris" href="${edicio ? `#/incidencies/${encodeURIComponent(inc.id)}` : '#/incidencies'}">Cancel·lar</a></div>
    </form>
  </section>`;
}
