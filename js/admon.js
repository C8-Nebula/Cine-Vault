// js/admon.js
const API_URL = 'http://localhost:3000';
let peliculas = [];

// Búsqueda, filtros y tabla
const buscador = document.getElementById('buscador');
const filtroEstado = document.getElementById('filtro-estado');
const filtroGenero = document.getElementById('filtro-genero');
const ordenarPor = document.getElementById('ordenar-por');
const btnLimpiar = document.getElementById('btn-limpiar-filtros');
const listaPeliculas = document.getElementById('lista-peliculas');
const contador = document.getElementById('contador-resultados');
const mensajeEstado = document.getElementById('mensaje-estado');

// Modal y formulario (POST y PUT)
const modalEl = document.getElementById('modal-pelicula');
const modalBootstrap = modalEl ? new bootstrap.Modal(modalEl) : null;
const formPelicula = document.getElementById('form-pelicula');
const modalTitulo = document.getElementById('modal-pelicula-titulo');
const btnNueva = document.getElementById('btn-nueva-pelicula');

const inputId = document.getElementById('pelicula-id');
const inputTitulo = document.getElementById('input-titulo');
const inputAnio = document.getElementById('input-anio');
const inputDirector = document.getElementById('input-director');
const inputGenero = document.getElementById('input-genero');
const inputPuntuacion = document.getElementById('input-calificacion');
const inputEstado = document.getElementById('input-estado');
const inputDescripcion = document.getElementById('input-descripcion');
const inputDuracion = document.getElementById('input-duracion');
const inputCalidad = document.getElementById('input-calidad');
const inputFormato = document.getElementById('input-formato');
const inputImagen = document.getElementById('input-imagen');

function avisar(texto, tipo = 'success') {
  if (!mensajeEstado) return;
  mensajeEstado.innerHTML = `<div class="alert alert-${tipo}">${texto}</div>`;
}

// GET: cargar películas desde JSON Server
async function cargarPeliculas() {
  try {
    const res = await fetch(`${API_URL}/peliculas`);
    peliculas = await res.json();
    llenarGeneros();
    filtrarYMostrar();
  } catch (error) {
    console.error('Error al cargar películas:', error);
    avisar('No se pudieron cargar las películas desde la API.', 'danger');
  }
}

function llenarGeneros() {
  const generos = new Set();

  peliculas.forEach((p) => {
    if (p.genero) {
      String(p.genero)
        .split(',')
        .forEach((g) => {
          const limpio = g.trim();
          if (limpio) generos.add(limpio);
        });
    }
  });

  filtroGenero.innerHTML = '<option value="">Todos los géneros</option>';
  generos.forEach((g) => {
    const option = document.createElement('option');
    option.value = g.toLowerCase();
    option.textContent = g;
    filtroGenero.appendChild(option);
  });
}

function filtrarYMostrar() {
  const texto = buscador.value.toLowerCase().trim();
  const estado = filtroEstado.value.toLowerCase();
  const genero = filtroGenero.value.toLowerCase();
  const orden = ordenarPor.value;

  let filtradas = peliculas.filter((p) => {
    const titulo = String(p.titulo || '').toLowerCase();
    const director = String(p.director || '').toLowerCase();
    const generoPeli = String(p.genero || '').toLowerCase();
    const estadoPeli = String(p.estado || '').toLowerCase();

    const coincideTexto =
      titulo.includes(texto) || director.includes(texto) || generoPeli.includes(texto);
    const coincideEstado = estado === '' || estadoPeli === estado;
    const coincideGenero = genero === '' || generoPeli.includes(genero);

    return coincideTexto && coincideEstado && coincideGenero;
  });

  if (orden === 'titulo-asc') {
    filtradas.sort((a, b) => String(a.titulo || '').localeCompare(String(b.titulo || '')));
  } else if (orden === 'titulo-desc') {
    filtradas.sort((a, b) => String(b.titulo || '').localeCompare(String(a.titulo || '')));
  } else if (orden === 'calificacion-desc') {
    filtradas.sort((a, b) => Number(b.puntuacion || 0) - Number(a.puntuacion || 0));
  }

  contador.textContent = `Mostrando ${filtradas.length} de ${peliculas.length} películas`;
  pintarTabla(filtradas);
}

function pintarTabla(datos) {
  listaPeliculas.innerHTML = '';

  if (datos.length === 0) {
    listaPeliculas.innerHTML = '<tr><td colspan="7">No hay películas para mostrar.</td></tr>';
    return;
  }

  datos.forEach((p) => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td><input type="checkbox" value="${p.id}"></td>
      <td><strong>${p.titulo || ''}</strong> (${p.anio || ''})</td>
      <td>${p.genero || ''}</td>
      <td>${p.director || ''}</td>
      <td>${p.puntuacion ?? ''}</td>
      <td>${p.formato || p.calidad || p.estado || '—'}</td>
      <td class="text-end">
        <button type="button" class="btn btn-sm btn-warning btn-editar me-1" data-id="${p.id}">Editar</button>
        <button type="button" class="btn btn-sm btn-danger btn-eliminar" data-id="${p.id}">Eliminar</button>
      </td>
    `;
    listaPeliculas.appendChild(fila);
  });
}

// Preparar formulario para crear (POST)
btnNueva?.addEventListener('click', () => {
  formPelicula.reset();
  inputId.value = '';
  modalTitulo.textContent = 'Añadir película';
});

// POST (crear) o PUT (actualizar) al enviar el formulario
formPelicula?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const peliculaData = {
    titulo: inputTitulo.value.trim(),
    anio: Number(inputAnio.value),
    genero: inputGenero.value.trim(),
    director: inputDirector.value.trim(),
    puntuacion: Number(inputPuntuacion.value),
    duracion: inputDuracion?.value.trim() || '2h 00m',
    calidad: inputCalidad?.value.trim() || '4K HDR',
    formato: inputFormato?.value.trim() || 'IMAX',
    imagen: inputImagen?.value.trim() || '',
    estado: inputEstado?.value || 'publicada',
    descripcion: inputDescripcion ? inputDescripcion.value.trim() : ''
  };

  if (!peliculaData.titulo || !peliculaData.anio || !peliculaData.genero || !peliculaData.director) {
    avisar('Completa título, año, género y director.', 'warning');
    return;
  }

  const id = inputId.value;
  const esEdicion = Boolean(id);
  const url = esEdicion ? `${API_URL}/peliculas/${id}` : `${API_URL}/peliculas`;
  const metodo = esEdicion ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(peliculaData)
    });

    if (!res.ok) throw new Error('Error al guardar en la API');

    modalBootstrap?.hide();
    avisar(esEdicion ? 'Película actualizada (PUT).' : 'Película creada (POST).', 'success');
    await cargarPeliculas();
  } catch (error) {
    console.error(error);
    avisar('No se pudo guardar la película.', 'danger');
  }
});

// Preparar PUT o ejecutar DELETE desde los botones de cada fila
listaPeliculas?.addEventListener('click', async (e) => {
  const btnEditar = e.target.closest('.btn-editar');
  const btnEliminar = e.target.closest('.btn-eliminar');

  if (btnEditar) {
    const id = btnEditar.dataset.id;
    const peli = peliculas.find((item) => String(item.id) === String(id));
    if (!peli) return;

    inputId.value = peli.id;
    inputTitulo.value = peli.titulo || '';
    inputAnio.value = peli.anio || '';
    inputGenero.value = peli.genero || '';
    inputDirector.value = peli.director || '';
    inputPuntuacion.value = peli.puntuacion ?? '';
    if (inputDuracion) inputDuracion.value = peli.duracion || '';
    if (inputCalidad) inputCalidad.value = peli.calidad || '';
    if (inputFormato) inputFormato.value = peli.formato || '';
    if (inputImagen) inputImagen.value = peli.imagen || '';
    if (inputEstado) inputEstado.value = peli.estado || 'publicada';
    if (inputDescripcion) inputDescripcion.value = peli.descripcion || '';

    modalTitulo.textContent = 'Editar película';
    modalBootstrap?.show();
  }

  if (btnEliminar) {
    const id = btnEliminar.dataset.id;
    const confirmar = confirm('¿Seguro que deseas eliminar esta película?');
    if (!confirmar) return;

    try {
      const res = await fetch(`${API_URL}/peliculas/${id}`, {
        method: 'DELETE'
      });

      if (!res.ok) throw new Error('Error al eliminar en la API');

      avisar('Película eliminada (DELETE).', 'success');
      await cargarPeliculas();
    } catch (error) {
      console.error(error);
      avisar('No se pudo eliminar la película.', 'danger');
    }
  }
});

// Eventos de búsqueda y filtros
buscador?.addEventListener('input', filtrarYMostrar);
filtroEstado?.addEventListener('change', filtrarYMostrar);
filtroGenero?.addEventListener('change', filtrarYMostrar);
ordenarPor?.addEventListener('change', filtrarYMostrar);

btnLimpiar?.addEventListener('click', () => {
  buscador.value = '';
  filtroEstado.value = '';
  filtroGenero.value = '';
  ordenarPor.value = 'reciente';
  filtrarYMostrar();
});

cargarPeliculas();