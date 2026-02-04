const messages = [
    { jp: "本当に？", es: "Segura?" },
    { jp: "もう一度考えて", es: "Piensalo bien..." },
    { jp: "お願い", es: "Por favor..." },
    { jp: "悲しいよ", es: "Me pondre triste..." },
    { jp: "私を見て", es: "Mirame a los ojos" },
    { jp: "心が痛い", es: "Me duele el corazon" },
    { jp: "最後のチャンス", es: "Ultima oportunidad" },
    { jp: "愛してる", es: "Te quiero mucho" },
    { jp: "お願いします", es: "Porfiii" },
    { jp: "はいと言って", es: "Di que si!" }
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');

    const jpSpan = noButton.querySelector('.jp');
    const esSpan = noButton.querySelector('.es');

    jpSpan.textContent = messages[messageIndex].jp;
    esSpan.textContent = messages[messageIndex].es;

    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.3}px`;
    yesButton.style.padding = `${parseFloat(window.getComputedStyle(yesButton).paddingTop) * 1.1}px ${parseFloat(window.getComputedStyle(yesButton).paddingLeft) * 1.1}px`;

    // Add shake animation to no button
    noButton.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        noButton.style.animation = '';
    }, 500);
}

function handleYesClick() {
    // Add celebration effect before redirect
    document.body.style.transition = 'all 0.5s ease';
    document.body.style.background = 'linear-gradient(135deg, #ffb7c5 0%, #ff91a4 50%, #ff6b8a 100%)';

    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 500);
}

// Add shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
