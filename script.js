// Configura o fundo do site
document.body.style.margin = '0';
document.body.style.height = '100vh';
document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.background = 'linear-gradient(to bottom, #000000, #1a0a2b, #000033)';
document.body.style.fontFamily = '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif';

// Poema
const poema = `Rosas são vermelhas,
Violetas são azuis,
Cada batida do meu coração
Sussurra por você, meu amor.`;

// Criação da carta
const carta = document.createElement('div');
carta.style.width = '320px';
carta.style.height = '200px';
carta.style.background = 'linear-gradient(to bottom right, #ff4b5c, #c70039)';
carta.style.border = '4px solid #900028';
carta.style.borderRadius = '16px';
carta.style.boxShadow = '0 10px 40px rgba(0,0,0,0.7)';
carta.style.cursor = 'pointer';
carta.style.display = 'flex';
carta.style.alignItems = 'center';
carta.style.justifyContent = 'center';
carta.style.position = 'relative';
carta.style.transformStyle = 'preserve-3d';
carta.style.transition = 'transform 1s ease';

// Texto da carta
const textoCarta = document.createElement('span');
textoCarta.innerText = 'Clique aqui 💌';
textoCarta.style.color = 'white';
textoCarta.style.fontSize = '1.3rem';
textoCarta.style.fontWeight = 'bold';
textoCarta.style.letterSpacing = '2px'; // letras mais espaçadas
textoCarta.style.fontFamily = '"Dancing Script", cursive, serif';
textoCarta.style.whiteSpace = 'nowrap';
carta.appendChild(textoCarta);

// Função de digitação
function escreverTexto(element, text, delay = 50) {
    element.innerText = '';
    let i = 0;
    const interval = setInterval(() => {
        element.innerText += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, delay);
}

// Inicialmente anima o texto da carta
escreverTexto(textoCarta, 'Clique aqui 💌', 100);

// Função para criar o papel com poema
function criarPapelPoema() {
    // Verifica se já existe para evitar duplicação
    if (document.getElementById('papelPoema')) return;

    const papel = document.createElement('div');
    papel.id = 'papelPoema';
    papel.style.position = 'absolute';
    papel.style.width = '280px';
    papel.style.height = '180px';
    papel.style.top = '50%';
    papel.style.left = '50%';
    papel.style.transform = 'translate(-50%, -120%)'; // inicia acima
    papel.style.backgroundColor = '#fff8e1';
    papel.style.color = '#333';
    papel.style.display = 'flex';
    papel.style.justifyContent = 'center';
    papel.style.alignItems = 'center';
    papel.style.padding = '1rem';
    papel.style.textAlign = 'center';
    papel.style.fontFamily = '"Segoe Script", cursive, serif';
    papel.style.fontSize = '1rem';
    papel.style.borderRadius = '8px';
    papel.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    papel.style.opacity = '0';
    papel.style.transition = 'all 1s ease';

    carta.appendChild(papel);

    // Força animação no próximo frame para transição suave
    requestAnimationFrame(() => {
        papel.style.transform = 'translate(-50%, -50%)'; // desce para o centro da carta
        papel.style.opacity = '1';
    });

    // Inicia digitação do poema
    setTimeout(() => {
        escreverTexto(papel, poema, 80);
    }, 600); // espera animação do papel completar parcialmente
}

// Evento de clique na carta
carta.addEventListener('click', () => {
    // Gira a carta suavemente para parecer que abre
    carta.style.transform = 'rotateY(180deg)';

    // Cria o papel com poema
    criarPapelPoema();
});

// Adiciona a carta ao body
document.body.appendChild(carta);
