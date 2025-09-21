// app.js
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('amigo');
  const btnAdd = document.getElementById('btnAdicionar');
  const btnSortear = document.getElementById('btnSortear');
  const btnLimpiar = document.getElementById('btnLimpiar');
  const lista = document.getElementById('listaAmigos');
  const resultado = document.getElementById('resultado');

  let amigos = [];

  function actualizarLista() {
    lista.innerHTML = '';
    amigos.forEach((amigo, index) => {
      const li = document.createElement('li');
      li.textContent = amigo;

      // botón para eliminar individualmente (opcional)
      const del = document.createElement('button');
      del.className = 'delete';
      del.title = `Eliminar ${amigo}`;
      del.textContent = '✖';
      del.addEventListener('click', () => {
        amigos.splice(index, 1);
        actualizarLista();
        resultado.textContent = '';
      });

      li.appendChild(del);
      lista.appendChild(li);
    });
  }

  function agregarAmigo() {
    const nombre = input.value.trim();
    if (nombre === '') {
      alert('Por favor, ingresa un nombre válido.');
      return;
    }
    // evitar duplicados (opcional)
    if (amigos.includes(nombre)) {
      alert('Ese nombre ya está en la lista.');
      input.value = '';
      return;
    }
    amigos.push(nombre);
    actualizarLista();
    input.value = '';
    input.focus();
  }

  function sortearAmigo() {
    if (amigos.length === 0) {
      alert('La lista está vacía. Agrega al menos un amigo.');
      return;
    }
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    resultado.textContent = `🎉 El amigo secreto es: ${amigoSorteado} 🎉`;
  }

  // limpiar lista
  btnLimpiar.addEventListener('click', () => {
    if (!confirm('¿Deseas borrar todos los nombres?')) return;
    amigos = [];
    actualizarLista();
    resultado.textContent = '';
    input.focus();
  });

  // eventos
  btnAdd.addEventListener('click', agregarAmigo);
  btnSortear.addEventListener('click', sortearAmigo);
  input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') agregarAmigo();
  });
});
