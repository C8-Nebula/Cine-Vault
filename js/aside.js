const tablaPeliculas = document.getElementById('lista-peliculas');

function usarAccionTabla(accion) {
  const seleccionadas = tablaPeliculas.querySelectorAll('input[type="checkbox"]:checked');

  if (seleccionadas.length !== 1) {
    alert('Selecciona una sola película de la tabla.');
    return;
  }

  const fila = seleccionadas[0].closest('tr');
  fila.querySelector(accion)?.click();
}

document.getElementById('btn-editar-aside').addEventListener('click', () => {
  usarAccionTabla('.btn-editar');
});

document.getElementById('btn-eliminar-aside').addEventListener('click', () => {
  usarAccionTabla('.btn-eliminar');
});
