// Elementos
//const abrirBtn = document.getElementById('abrirBtn');
const nomeInput = document.getElementById('nomeInput');
const erroMsg = document.getElementById('erroMsg');
const cartaContainer = document.getElementById('cartaContainer');
const bgMusic = document.getElementById('bgMusic');
//const audioControl = document.getElementById('audioControl');
const assinaturaTexto = document.getElementById('assinaturaTexto');

// Estado de reprodução
let isPlaying = false;

// Função para abrir a carta
abrirBtn.addEventListener('click', () => {
  const nome = nomeInput.value.trim();

  if (!nome) {
    erroMsg.textContent = 'Por favor, digite seu nome, minha bruxa preferida.';
    return;
  }

  // verifica primeira letra "C"
  if (nome.charAt(0).toUpperCase() !== 'B') {
    erroMsg.textContent = 'A carta só se abrirá para a bruxa certa!';
    return;
  }

  // limpar erro e mostrar carta
  erroMsg.textContent = '';
  document.getElementById('entrada').classList.add('hidden');
  cartaContainer.classList.remove('hidden');
  cartaContainer.setAttribute('aria-hidden', 'false');

  // preencher assinatura dinâmica
  assinaturaTexto.textContent = `Eu ${nome}, como Corvinal nata, não perderei essa oportunidade mágica.`;

  // tocar música (o clique no botão "Abrir" é interação do usuário, portanto reprodução deve ser permitida)
  bgMusic.play().then(() => {
    isPlaying = true;
    audioControl.textContent = '⏸️';
  }).catch(() => {
    // se o navegador bloquear, manter isPlaying false; o usuário pode clicar no botão central depois
    isPlaying = false;
    audioControl.textContent = '▶️';
  });
});


// Controle play/pause (botão topo central)
audioControl.addEventListener('click', () => {
  if (!bgMusic.src) return;

  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    audioControl.textContent = '▶️';
  } else {
    bgMusic.play().then(() => {
      isPlaying = true;
      audioControl.textContent = '⏸️';
    }).catch(() => {
      // se bloqueado, nada muda; pedir interação
      alert('Clique em "Abrir Carta" primeiro para permitir o áudio, ou toque qualquer lugar da página.');
    });
  }
});
