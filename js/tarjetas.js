function calcularEstadisticas(peliculas) {
  const generos = new Set();
  const notas = [];
  let publicadas = 0;
  let borradores = 0;

  peliculas.forEach((pelicula) => {
    String(pelicula.genero || '').split(',').forEach((genero) => {
      const nombre = genero.trim().toLowerCase();
      if (nombre) generos.add(nombre);
    });

    const nota = Number(pelicula.puntuacion);
    if (pelicula.puntuacion != null && String(pelicula.puntuacion).trim() !== '' && Number.isFinite(nota) && nota >= 0 && nota <= 10) {
      notas.push(nota);
    }

    const estado = String(pelicula.estado || '').trim().toLowerCase();
    if (estado === 'publicada') publicadas++;
    if (estado === 'borrador') borradores++;
  });

  return {
    total: peliculas.length,
    generos: generos.size,
    promedio: notas.length ? (notas.reduce((suma, nota) => suma + nota, 0) / notas.length).toFixed(1) : '—',
    publicadas,
    borradores,
    sinEstado: peliculas.length - publicadas - borradores,
    porcentaje: peliculas.length ? Math.round(publicadas / peliculas.length * 100) : 0
  };
}

let solicitudTarjetas = 0;

async function actualizarTarjetas() {
  const solicitud = ++solicitudTarjetas;
  const mensaje = document.getElementById('estado-tarjetas');

  try {
    const respuesta = await fetch('http://localhost:3000/peliculas');
    if (!respuesta.ok) throw new Error('No se pudo consultar el catálogo');
    const peliculas = await respuesta.json();
    if (!Array.isArray(peliculas)) throw new Error('Catálogo inválido');
    if (solicitud !== solicitudTarjetas) return;

    const datos = calcularEstadisticas(peliculas);
    Object.entries(datos).forEach(([nombre, valor]) => {
      document.getElementById('estadistica-' + nombre).textContent = valor;
    });
    mensaje.textContent = '';
  } catch (error) {
    if (solicitud !== solicitudTarjetas) return;
    document.querySelectorAll('[id^="estadistica-"]').forEach((elemento) => {
      elemento.textContent = '—';
    });
    mensaje.textContent = 'No se pudieron cargar las estadísticas. Revisa que la API esté encendida.';
  }
}

const observadorTarjetas = new MutationObserver(actualizarTarjetas);
observadorTarjetas.observe(document.getElementById('lista-peliculas'), { childList: true });
actualizarTarjetas();
