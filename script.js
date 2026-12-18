// ==========================================
// 1. FUNDO ANIMADO ESPACIAL
// ==========================================
const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];
let satellites = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initSpaceObjects();
}

function initSpaceObjects() {
    stars = [];
    satellites = [];

    const numStars = Math.floor((width * height) / 8000);
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.8 + 0.3,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2,
            alpha: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.005
        });
    }

    for (let i = 0; i < 4; i++) {
        satellites.push({
            x: Math.random() * width,
            y: Math.random() * height,
            speedX: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.8 + 0.4),
            speedY: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 4 + 2,
            trail: []
        });
    }
}

function drawSpace() {
    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
        star.x += star.speedX;
        star.y += star.speedY;
        star.alpha += star.twinkleSpeed;

        if (star.alpha > 1 || star.alpha < 0.1) {
            star.twinkleSpeed = -star.twinkleSpeed;
        }

        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.fill();
    });

    satellites.forEach(sat => {
        sat.x += sat.speedX;
        sat.y += sat.speedY;

        if (sat.x < -50) sat.x = width + 50;
        if (sat.x > width + 50) sat.x = -50;
        if (sat.y < -50) sat.y = height + 50;
        if (sat.y > height + 50) sat.y = -50;

        sat.trail.push({ x: sat.x, y: sat.y });
        if (sat.trail.length > 15) sat.trail.shift();

        ctx.beginPath();
        sat.trail.forEach((point, index) => {
            if (index === 0) ctx.moveTo(point.x, point.y);
            else ctx.lineTo(point.x, point.y);
        });
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sat.x, sat.y, sat.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(sat.x - sat.size * 3, sat.y);
        ctx.lineTo(sat.x + sat.size * 3, sat.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
    });

    requestAnimationFrame(drawSpace);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawSpace();


// ==========================================
// 2. MENU MOBILE RESPONSIVO
// ==========================================
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


// ==========================================
// 3. INTERATIVIDADE DOS CARDS DE SERVIÇO
// ==========================================
function selecionarServico(tipo) {
    const select = document.getElementById('tipo');
    const suporteSection = document.getElementById('suporte');

    if (tipo === 'conexao') {
        select.value = 'Conexão Ruim / Queda de Sinal';
    } else if (tipo === 'titularidade') {
        select.value = 'Troca de Titularidade';
    } else if (tipo === 'cadastro') {
        select.value = 'Atualização Cadastral';
    } else if (tipo === 'suporte') {
        select.value = 'Dúvida sobre Equipamento / Instalação';
    }

    suporteSection.scrollIntoView({ behavior: 'smooth' });

    const formBox = document.querySelector('.suporte-form-box');
    formBox.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.4)';
    setTimeout(() => {
        formBox.style.boxShadow = '0 10px 40px rgba(0,0,0,0.5)';
    }, 1500);
}


// ==========================================
// 4. ENVIO DO FORMULÁRIO PARA O NOVO WHATSAPP
// ==========================================
function enviarWhatsApp(event) {
    event.preventDefault();

    const tipo = document.getElementById('tipo').value;
    const nome = document.getElementById('nome').value;
    const documento = document.getElementById('documento').value;
    const endereco = document.getElementById('endereco').value;
    const mensagem = document.getElementById('mensagem').value;

    // Número atualizado: (11) 96238-2738
    const numeroWhatsApp = '5511962382738';

    const textoFormatado = 
`*Atendimento Starlink Brasil*%0A%0A` +
`*Tipo de Solicitação:* ${encodeURIComponent(tipo)}%0A` +
`*Nome / Razão Social:* ${encodeURIComponent(nome)}%0A` +
`*CPF/CNPJ:* ${encodeURIComponent(documento)}%0A` +
`*Endereço:* ${encodeURIComponent(endereco)}%0A%0A` +
`*Descrição:*%0A${encodeURIComponent(mensagem)}`;

    const url = `https://wa.me/${numeroWhatsApp}?text=${textoFormatado}`;
    window.open(url, '_blank');
}
