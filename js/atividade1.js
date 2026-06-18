// Selecionando os elementos do HTML usando o DOM
const inputMissao = document.getElementById('nova-missao');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaMissoes = document.getElementById('lista-missoes');

// Função para adicionar uma nova missão na tabela
function adicionarMissao() {
    const textoMissao = inputMissao.value.trim();

    // Validação: Impede que o campo seja enviado vazio
    if (textoMissao === "") {
        alert("⚠️ Por favor, digite o nome de uma missão antes de aceitá-la!");
        return;
    }

    // 1. Cria a linha da tabela (tr)
    const linha = document.createElement('tr');

    // 2. Cria a célula do texto da missão (td)
    const colunaTexto = document.createElement('td');
    colunaTexto.textContent = `⚔️ ${textoMissao}`;

    // 3. Cria a célula das ações/botões (td)
    const colunaAcoes = document.createElement('td');
    colunaAcoes.className = 'coluna-acoes';

    // 4. Cria o botão de "Concluir" (Desafio Extra)
    const btnConcluir = document.createElement('button');
    btnConcluir.textContent = "✅";
    btnConcluir.className = 'btn-concluir';
    btnConcluir.title = "Marcar missão como concluída";
    btnConcluir.addEventListener('click', function() {
        linha.classList.toggle('missao-concluida');
    });

    // 5. Cria o botão de "Remover"
    const btnRemover = document.createElement('button');
    btnRemover.textContent = "🗑️";
    btnRemover.className = 'btn-remover';
    btnRemover.title = "Abandonar missão";
    btnRemover.addEventListener('click', function() {
        linha.remove(); // Remove a linha inteira da tabela
    });

    // 6. Junta os botões na coluna de ações
    colunaAcoes.appendChild(btnConcluir);
    colunaAcoes.appendChild(btnRemover);

    // 7. Junta as colunas criadas dentro da linha (tr)
    linha.appendChild(colunaTexto);
    linha.appendChild(colunaAcoes);

    // 8. Coloca a linha pronta dentro do corpo da tabela (tbody)
    listaMissoes.appendChild(linha);

    // 9. Limpa o campo de entrada e foca o cursor nele novamente
    inputMissao.value = "";
    inputMissao.focus();
}

// Ouvinte de Evento: Clicar no botão adicionar
btnAdicionar.addEventListener('click', adicionarMissao);

// Ouvinte de Evento: Pressionar a tecla "Enter" no teclado para facilitar
inputMissao.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        adicionarMissao();
    }
});
