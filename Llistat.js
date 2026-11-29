import { escapar, nomEstat, classeEstat } from './utils.js';

export function Llistat(incidencies, filtre) {
  let visibles = filtre === 'tots' ? incidencies : incidencies.filter(inc => inc.estat === filtre);
  let obertes = incidencies.filter(inc => inc.estat === 'obert').length;
  let proces = incidencies.filter(inc => inc.estat === 'en procés').length;
  let tancades = incidencies.filter(inc => inc.estat === 'tancat').length;

  return `
    <div class="resum">
      <div><strong>${incidencies.length}</strong><span>Total Incidències</span></div>
      <div><strong>${obertes}</strong><span>Obertes</span></div>
      <div><strong>${proces}</strong><span>En Procés</span></div>
      <div><strong>${tancades}</strong><span>Tancades</span></div>
    </div>
    <section class="filtres">
      <label>Estat
        <select id="filtre-estat">
          <option value="tots" ${filtre === 'tots' ? 'selected' : ''}>Tots</option>
          <option value="obert" ${filtre === 'obert' ? 'selected' : ''}>Obert</option>
          <option value="en procés" ${filtre === 'en procés' ? 'selected' : ''}>En Procés</option>
          <option value="tancat" ${filtre === 'tancat' ? 'selected' : ''}>Tancat</option>
        </select>
      </label>
      <button class="gris" type="button" data-action="netejar">Netejar filtres</button>
    </section>
    <div class="nova"><a class="boto" href="#/incidencies/nova">＋ Nova Incidència</a></div>
    ${visibles.length === 0 ? `<p class="missatge">${incidencies.length === 0 ? 'No hi ha incidències.' : 'No hi ha incidències amb aquest filtre.'}</p>` : `
    <div class="taula-scroll"><table>
      <thead><tr><th>ID</th><th>Títol</th><th>Descripció</th><th>Estat</th><th>Prioritat</th><th>Assignat</th><th>Data</th><th>Accions</th></tr></thead>
      <tbody>${visibles.map(inc => `
        <tr>
          <td>${escapar(inc.id)}</td>
          <td><a href="#/incidencies/${encodeURIComponent(inc.id)}">${escapar(inc.titol)}</a></td>
          <td>${escapar(inc.descripcio)}</td>
          <td><span class="etiqueta ${classeEstat(inc.estat)}">${nomEstat(inc.estat)}</span></td>
          <td><span class="etiqueta ${escapar(inc.prioritat)}">${escapar(inc.prioritat)}</span></td>
          <td>${escapar(inc.assignat)}</td><td>${escapar(inc.dataCreacio)}</td>
          <td class="accions"><a class="boto petit" href="#/incidencies/${encodeURIComponent(inc.id)}">Veure</a> <a class="boto verd petit" href="#/incidencies/${encodeURIComponent(inc.id)}/editar">Edita</a> <button class="vermell petit" data-action="eliminar" data-id="${escapar(inc.id)}">Elimina</button></td>
        </tr>`).join('')}</tbody>
    </table></div>`}
  `;
}
