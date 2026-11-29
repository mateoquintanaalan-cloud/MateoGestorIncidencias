// Decidim quina vista s'ha de mostrar segons el hash.
export function obtenirRuta() {
  let ruta = location.hash.slice(1) || '/incidencies';
  let parts = ruta.split('/').filter(Boolean);
  if (parts[0] !== 'incidencies') return { tipus: 'error' };
  if (parts.length === 1) return { tipus: 'llistat' };
  if (parts.length === 2 && parts[1] === 'nova') return { tipus: 'nova' };
  if (parts.length === 2) return { tipus: 'detall', id: parts[1] };
  if (parts.length === 3 && parts[2] === 'editar') return { tipus: 'editar', id: parts[1] };
  return { tipus: 'error' };
}
