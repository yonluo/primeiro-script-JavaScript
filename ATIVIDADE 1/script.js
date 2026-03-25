document.getElementById('btnAlert').addEventListener('click', function() {
  alert('Olá! Esta é uma mensagem de alert().');
});

document.getElementById('btnConsole').addEventListener('click', function() {
  console.log('Mensagem no console: Olá do script.js');
  console.log({time: new Date().toLocaleTimeString()});
  console.warn('Isto é um aviso (console.warn).');
  console.error('Isto é um erro (console.error).');
});

document.getElementById('btnDOM').addEventListener('click', function() {
  const out = document.getElementById('output');
  out.textContent = 'Mensagem atualizada no DOM às ' + new Date().toLocaleTimeString();
});

window.addEventListener('load', function() {
  document.getElementById('output').textContent = 'Página carregada — use os botões para ver exemplos.';
  console.log('Página carregada: abra o console e clique nos botões para experimentar.');
});
