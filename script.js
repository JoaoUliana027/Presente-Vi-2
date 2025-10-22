// script.js

// 1. Mensagem Surpresa
document.getElementById('botao-surpresa').addEventListener('click', function() {
    const sectionMensagem = document.getElementById('mensagem-principal');
    
    // Tenta tocar a música após o clique (resolve o bloqueio de autoplay dos navegadores)
    const musica = document.getElementById('musicaFundo');
    if (musica) {
        // O .catch() evita erros caso o navegador ainda bloqueie, mas tenta iniciar
        musica.play().catch(error => {
            console.log("A reprodução de áudio foi iniciada com um clique.", error);
        });
    }

    // Personalizando a mensagem para a "Rora"
    sectionMensagem.querySelector('h2').textContent = "Rora, Eu Te Amo Mais Que Tudo!";
    sectionMensagem.querySelector('p').textContent = "Minha Rora linda, você é o meu sol, minha lua e todas as minhas estrelas. Obrigado por existir na minha vida, você é a melhor surpresa de todas!";

    // Adiciona uma classe CSS para um efeito visual
    sectionMensagem.classList.add('surpresa-visivel');

    // Remove o botão após o clique
    this.style.display = 'none';
});

// 2. Contagem de Dias Juntos
function calcularDiasJuntos() {
    // --- IMPORTANTE: DATA CORRIGIDA PARA DAR 343 DIAS (12 de Novembro de 2024) ---
    // Mês é indexado de 0 (Janeiro) a 11 (Dezembro). Novembro é 10.
    const dataInicio = new Date(2024, 10, 12); 
    // -------------------------------------------------------------------------------
    
    const hoje = new Date();

    // Calcula a diferença em milissegundos
    const diferencaTempo = hoje.getTime() - dataInicio.getTime();

    // Converte milissegundos para dias
    const umDiaEmMs = 1000 * 60 * 60 * 24;
    const diasJuntos = Math.floor(diferencaTempo / umDiaEmMs);

    // Exibe o resultado
    document.getElementById('dias-juntos').textContent = `Estamos juntos há ${diasJuntos} dias! E contando...`;
}

// Chama a função ao carregar a página
calcularDiasJuntos();