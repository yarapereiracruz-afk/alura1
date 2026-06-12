// Seleciona todos os olhos
const eyes = document.querySelectorAll('.eye');
const svg = document.querySelector('.monalisa-canvas');

// Função para calcular o ângulo entre dois pontos
function calcularAngulo(x1, y1, x2, y2) {
    return Math.atan2(y2 - y1, x2 - x1);
}

// Função para calcular a distância entre dois pontos
function calcularDistancia(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

// Listener para movimento do mouse
document.addEventListener('mousemove', (evento) => {
    const mouseX = evento.clientX;
    const mouseY = evento.clientY;
    
    eyes.forEach((eye) => {
        const iris = eye.querySelector('.iris');
        const pupil = eye.querySelector('.pupil');
        
        const irisOriginalX = parseFloat(iris.getAttribute('cx'));
        const irisOriginalY = parseFloat(iris.getAttribute('cy'));
        
        const svgRect = svg.getBoundingClientRect();
        const escalaX = svg.clientWidth / svg.viewBox.baseVal.width;
        const escalaY = svg.clientHeight / svg.viewBox.baseVal.height;
        
        const irisPageX = svgRect.left + (irisOriginalX * escalaX);
        const irisPageY = svgRect.top + (irisOriginalY * escalaY);
        
        const angulo = calcularAngulo(irisPageX, irisPageY, mouseX, mouseY);
        
        const raioMaximo = 6;
        
        const novaPupilX = irisOriginalX + (Math.cos(angulo) * raioMaximo);
        const novaPupilY = irisOriginalY + (Math.sin(angulo) * raioMaximo);
        
        iris.setAttribute('cx', irisOriginalX + (Math.cos(angulo) * (raioMaximo * 0.6)));
        iris.setAttribute('cy', irisOriginalY + (Math.sin(angulo) * (raioMaximo * 0.6)));
        
        pupil.setAttribute('cx', novaPupilX);
        pupil.setAttribute('cy', novaPupilY);
    });
});

// Reset dos olhos ao sair da tela
document.addEventListener('mouseleave', () => {
    eyes.forEach((eye) => {
        const iris = eye.querySelector('.iris');
        const pupil = eye.querySelector('.pupil');
        
        if (eye.dataset.eye === 'left') {
            iris.setAttribute('cx', '160');
            iris.setAttribute('cy', '125');
            pupil.setAttribute('cx', '160');
            pupil.setAttribute('cy', '125');
        } else {
            iris.setAttribute('cx', '240');
            iris.setAttribute('cy', '125');
            pupil.setAttribute('cx', '240');
            pupil.setAttribute('cy', '125');
        }
    });
});

// Efeito de interatividade ao tocar (para dispositivos móveis)
document.addEventListener('touchmove', (evento) => {
    const touch = evento.touches[0];
    const mouseX = touch.clientX;
    const mouseY = touch.clientY;
    
    eyes.forEach((eye) => {
        const iris = eye.querySelector('.iris');
        const pupil = eye.querySelector('.pupil');
        
        const irisOriginalX = parseFloat(iris.getAttribute('cx'));
        const irisOriginalY = parseFloat(iris.getAttribute('cy'));
        
        const svgRect = svg.getBoundingClientRect();
        const escalaX = svg.clientWidth / svg.viewBox.baseVal.width;
        const escalaY = svg.clientHeight / svg.viewBox.baseVal.height;
        
        const irisPageX = svgRect.left + (irisOriginalX * escalaX);
        const irisPageY = svgRect.top + (irisOriginalY * escalaY);
        
        const angulo = calcularAngulo(irisPageX, irisPageY, mouseX, mouseY);
        
        const raioMaximo = 6;
        
        const novaPupilX = irisOriginalX + (Math.cos(angulo) * raioMaximo);
        const novaPupilY = irisOriginalY + (Math.sin(angulo) * raioMaximo);
        
        iris.setAttribute('cx', irisOriginalX + (Math.cos(angulo) * (raioMaximo * 0.6)));
        iris.setAttribute('cy', irisOriginalY + (Math.sin(angulo) * (raioMaximo * 0.6)));
        
        pupil.setAttribute('cx', novaPupilX);
        pupil.setAttribute('cy', novaPupilY);
    });
}, false);

console.log('🎨 Arte Interativa da Monalisa carregada com sucesso!');
console.log('👀 Mova o mouse para ver os olhos se moverem.');