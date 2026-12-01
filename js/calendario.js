function atualizarCalendario() {
  const diasDaSemana = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const hoje = new Date().getDay();
  const elementoAula = document.getElementById('aula-de-hoje');
  const tabela = document.querySelector('#view-curso .horarios-curso table');

  if (!elementoAula || !tabela) {
    throw new Error('Não foi possível encontrar o horário ou o campo da aula de hoje.');
  }

  tabela.querySelectorAll('.dia-atual').forEach((celula) => {
    celula.classList.remove('dia-atual');
  });

  if (hoje === 0 || hoje === 6) {
    elementoAula.textContent = 'Não haverá aula';
    return;
  }

  const colunaDoDia = hoje;
  const linhas = tabela.querySelectorAll('tr');
  const cabecalhoDoDia = linhas[0].cells[colunaDoDia];

  if (!cabecalhoDoDia) {
    throw new Error(`Não foi encontrada a coluna de ${diasDaSemana[hoje]}.`);
  }

  cabecalhoDoDia.classList.add('dia-atual');
  const materias = new Set();

  linhas.forEach((linha, indice) => {
    if (indice === 0) return;

    const celulaDaMateria = linha.cells[colunaDoDia];
    if (!celulaDaMateria) return;

    celulaDaMateria.classList.add('dia-atual');
    const materia = celulaDaMateria.textContent.trim();
    if (materia) materias.add(materia);
  });

  elementoAula.textContent = materias.size
    ? Array.from(materias).join(' • ')
    : 'Não há aula programada';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', atualizarCalendario);
} else {
  atualizarCalendario();
}
