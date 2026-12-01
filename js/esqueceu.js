document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formRecuperacao');
  const emailInput = document.getElementById('emailRecuperacao');
  const senhaInput = document.getElementById('novaSenha');
  const confirmarSenhaInput = document.getElementById('confirmarSenha');
  const mensagem = document.getElementById('mensagemRecuperacao');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    mensagem.textContent = '';

    if (senhaInput.value !== confirmarSenhaInput.value) {
      mensagem.textContent = 'As senhas não coincidem.';
      return;
    }

    localStorage.setItem('emailAdmin', emailInput.value.trim().toLowerCase());
    localStorage.setItem('senhaAdmin', senhaInput.value);
    mensagem.textContent = 'E-mail e senha atualizados neste navegador. Use-os para entrar.';
    form.reset();
  });
});
