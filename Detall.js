import { escapar, nomEstat } from './utils.js';
export function Detall(inc) {
  return `<section class="panell">
    <h2>${escapar(inc.titol)}</h2>
    <p><strong>ID:</strong> ${escapar(inc.id)}</p>
    <p><strong>Descripció:</strong> ${escapar(inc.descripcio)}</p>
    <p><strong>Estat:</strong> ${escapar(nomEstat(inc.estat))}</p>
    <p><strong>Prioritat:</strong> ${escapar(inc.prioritat)}</p>
    <p><strong>Assignat:</strong> ${escapar(inc.assignat)}</p>
    <p><strong>Data:</strong> ${escapar(inc.dataCreacio)}</p>
    <a class="boto verd" href="#/incidencies/${encodeURIComponent(inc.id)}/editar">Editar</a>
    <a class="boto gris" href="#/incidencies">Tornar al llistat</a>
  </section>`;
}
