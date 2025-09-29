document.addEventListener('DOMContentLoaded', () => {
    const conversationDisplay = document.getElementById('conversation-display');
    const choicesArea = document.getElementById('choices-area');
    const restartButton = document.getElementById('restart-button');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');

    const conversationNodes = {
        'start': {
            message: 'Olá! Eu sou a Mya 🤖✨. Estou aqui para conversar e ajudar você a cuidar do seu bem-estar. O que você gostaria de discutir hoje?',
            choices: [
                { text: 'Quero falar sobre meus sentimentos 💭', nextNodeId: 'feelings' },
                { text: 'Preciso de fontes de ajuda 🧑‍⚕️', nextNodeId: 'support_sources' },
                { text: 'Quero dicas para sair da rotina 🌱', nextNodeId: 'routine' },
                { text: 'Conversar pelo WhatsApp 📱', action: 'whatsapp' }
            ]
        },
        'feelings': {
            message: 'Entender os sentimentos é um passo importante 💙. Como você está se sentindo hoje?',
            choices: [
                { text: 'Triste 😔', nextNodeId: 'sadness' },
                { text: 'Ansioso(a) 😟', nextNodeId: 'anxiety' },
                { text: 'Sem energia 😴', nextNodeId: 'tiredness' },
                { text: 'Voltar ao início', nextNodeId: 'start' }
            ]
        },
        'sadness': {
            message: 'É normal ter dias tristes. Tente escrever seus pensamentos, ouvir músicas calmas ou conversar com alguém de confiança. Quer que eu sugira fontes de ajuda?',
            choices: [
                { text: 'Sim, por favor', nextNodeId: 'support_sources' },
                { text: 'Não agora', nextNodeId: 'end_conversation' }
            ]
        },
        'anxiety': {
            message: 'A ansiedade pode ser pesada 💭. Experimente respiração profunda: inspire por 4 segundos, segure por 4 e solte devagar. Deseja mais técnicas?',
            choices: [
                { text: 'Sim, quero mais', nextNodeId: 'anxiety_tips' },
                { text: 'Não, obrigado(a)', nextNodeId: 'end_conversation' }
            ]
        },
        'anxiety_tips': {
            message: 'Outras técnicas incluem: caminhar um pouco, praticar mindfulness ou tomar um chá quente 🍵. Quer que eu indique fontes de ajuda profissional?',
            choices: [
                { text: 'Sim', nextNodeId: 'support_sources' },
                { text: 'Talvez depois', nextNodeId: 'end_conversation' }
            ]
        },
        'tiredness': {
            message: 'Quando o corpo e a mente estão cansados, pequenas pausas ajudam 🌿. Que tal alongar, beber água ou dar uma volta rápida?',
            choices: [
                { text: 'Boa ideia! Quero mais dicas', nextNodeId: 'routine' },
                { text: 'Prefiro parar por aqui', nextNodeId: 'end_conversation' }
            ]
        },
        'support_sources': {
            message: 'Você não precisa enfrentar tudo sozinho(a) 💙. Algumas fontes de ajuda podem ser: \n\n- Conversar com amigos ou familiares 👨‍👩‍👧\n- Procurar um psicólogo ou terapeuta 🧑‍⚕️\n- Ligar para o CVV (188) se estiver em sofrimento emocional ☎️',
            choices: [
                { text: 'Quero dicas para aliviar o dia a dia', nextNodeId: 'routine' },
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'routine': {
            message: 'Sair da rotina ajuda a recarregar as energias ⚡. Algumas ideias: \n\n- Fazer uma caminhada em um lugar diferente 🚶\n- Aprender algo novo 🎨\n- Ouvir música ou um podcast 🎧\n- Reservar tempo para algo que você gosta 💛',
            choices: [
                { text: 'Quero mais sugestões!', nextNodeId: 'routine_extra' },
                { text: 'Voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar', nextNodeId: 'end_conversation' }
            ]
        },
        'routine_extra': {
            message: 'Você também pode: \n\n- Escrever um diário ✍️\n- Praticar meditação 🧘\n- Cozinhar uma receita diferente 🍲\n- Desligar um pouco das redes sociais 📵',
            choices: [
                { text: 'Gostei, quero voltar ao início', nextNodeId: 'start' },
                { text: 'Encerrar conversa', nextNodeId: 'end_conversation' }
            ]
        },
        'end_conversation': {
            message: 'Foi um prazer conversar com você 💖. Lembre-se: cuidar de si é muito importante. Sempre que quiser, estarei aqui!',
            choices: [
                { text: 'Iniciar nova conversa', nextNodeId: 'start' }
            ]
        }
    };

    let currentNodeId = 'start';

    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    function hideMessage() {
        messageBox.style.display = 'none';
    }

    function addMessageToDisplay(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.textContent = text;
        conversationDisplay.appendChild(messageDiv);
        conversationDisplay.scrollTop = conversationDisplay.scrollHeight;
    }

    function displayNode(nodeId) {
        const node = conversationNodes[nodeId];
        if (!node) {
            addMessageToDisplay('Erro: Nó de conversa não encontrado.', 'bot');
            choicesArea.innerHTML = '';
            return;
        }

        addMessageToDisplay(node.message, 'bot');
        choicesArea.innerHTML = '';

        node.choices.forEach(choice => {
            const button = document.createElement('button');
            button.classList.add('choice-button');
            button.textContent = choice.text;
            button.addEventListener('click', () => {
                if (choice.action === 'whatsapp') {
                    window.open('https://wa.me/5511999999999?text=Ol%C3%A1%20Mya%2C%20gostaria%20de%20conversar%20sobre%20meu%20bem-estar', '_blank');
                    addMessageToDisplay(choice.text, 'user');
                } else {
                    handleChoice(choice.text, choice.nextNodeId);
                }
            });
            choicesArea.appendChild(button);
        });
    }

    function handleChoice(choiceText, nextNodeId) {
        addMessageToDisplay(choiceText, 'user');
        currentNodeId = nextNodeId;
        displayNode(currentNodeId);
    }

    function restartConversation() {
        if (confirm('Deseja reiniciar a conversa com a Mya?')) {
            conversationDisplay.innerHTML = '';
            currentNodeId = 'start';
            displayNode(currentNodeId);
        }
    }

    restartButton.addEventListener('click', restartConversation);
    closeMessageBtn.addEventListener('click', hideMessage);
    messageBox.addEventListener('click', (e) => {
        if (e.target === messageBox) {
            hideMessage();
        }
    });

    displayNode(currentNodeId);
});