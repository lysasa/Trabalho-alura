// Acessibilidade: controle de fonte global (persistência em localStorage)
(function(){
  const MIN = 12, MAX = 24, STEP = 2;
  let size = parseInt(localStorage.getItem('fontSize'), 10);
  if (!size) size = 16;

  apply();

  const inc = document.getElementById('increase-font');
  const dec = document.getElementById('decrease-font');

  if (!inc || !dec) {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }

  function wire(){
    const _inc = document.getElementById('increase-font');
    const _dec = document.getElementById('decrease-font');
    if (!_inc || !_dec) return;

    _inc.addEventListener('click', () => {
      size = Math.min(size + STEP, MAX);
      apply();
    });

    _dec.addEventListener('click', () => {
      size = Math.max(size - STEP, MIN);
      apply();
    });
  }

  function apply(){
    document.documentElement.style.fontSize = size + 'px';
    localStorage.setItem('fontSize', String(size));
  }
})();
