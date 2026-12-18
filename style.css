/* Reset e Variáveis Globais */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --bg-pure: #000000;
    --bg-dark: #0a0a0a;
    --bg-card: rgba(18, 18, 18, 0.85);
    --white: #ffffff;
    --gray-light: #e0e0e0;
    --gray-muted: #a0a0a0;
    --border-color: rgba(255, 255, 255, 0.2);
    --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

html {
    scroll-behavior: smooth;
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-pure);
    color: var(--white);
}

body {
    overflow-x: hidden;
    position: relative;
    line-height: 1.6;
}

#space-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(circle at 50% 20%, #111111 0%, #000000 80%);
}

.container {
    width: 100%;
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Navbar */
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-color);
    transition: var(--transition);
}

.nav-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
}

.logo-container {
    display: flex;
    align-items: center;
    text-decoration: none;
}

.logo-img, .svg-logo {
    height: 55px;
    width: auto;
    object-fit: contain;
    transition: var(--transition);
}

.logo-container:hover .logo-img,
.logo-container:hover .svg-logo {
    transform: scale(1.05);
    filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.6));
}

.nav-links {
    display: flex;
    gap: 28px;
}

.nav-links a {
    color: var(--gray-light);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: var(--transition);
    padding: 8px 0;
    position: relative;
}

.nav-links a::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--white);
    transition: var(--transition);
}

.nav-links a:hover {
    color: var(--white);
}

.nav-links a:hover::after {
    width: 100%;
}

.nav-actions {
    display: flex;
    align-items: center;
    gap: 15px;
}

/* Botões */
.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.95rem;
    text-decoration: none;
    cursor: pointer;
    transition: var(--transition);
    border: 2px solid transparent;
}

.btn-whatsapp {
    background: var(--white);
    color: var(--bg-pure);
    border-color: var(--white);
}

.btn-whatsapp:hover {
    background: transparent;
    color: var(--white);
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
    transform: translateY(-2px);
}

.btn-whatsapp-lg {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 16px 36px;
    border-radius: 50px;
    font-weight: 800;
    font-size: 1.05rem;
    text-decoration: none;
    background: var(--white);
    color: var(--bg-pure);
    border: 2px solid var(--white);
    transition: var(--transition);
    box-shadow: 0 0 25px rgba(255, 255, 255, 0.25);
}

.btn-whatsapp-lg:hover {
    background: transparent;
    color: var(--white);
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 0 35px rgba(255, 255, 255, 0.5);
}

.btn-primary {
    background: var(--white);
    color: var(--bg-pure);
}

.btn-primary:hover {
    background: #dcdcdc;
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.btn-outline {
    background: transparent;
    color: var(--white);
    border-color: var(--white);
}

.btn-outline:hover {
    background: var(--white);
    color: var(--bg-pure);
    transform: translateY(-3px);
}

.btn-block {
    width: 100%;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--white);
    font-size: 1.6rem;
    cursor: pointer;
}

/* Hero Section */
.hero {
    padding-top: 160px;
    padding-bottom: 100px;
    text-align: center;
    position: relative;
}

.hero-content {
    max-width: 950px;
}

.badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    border-radius: 50px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid var(--border-color);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 24px;
    animation: pulseBorder 3s infinite;
}

.hero h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(2.2rem, 5vw, 4rem);
    line-height: 1.15;
    margin-bottom: 24px;
    letter-spacing: 1px;
}

.hero h1 .highlight {
    display: block;
    background: linear-gradient(90deg, #ffffff 0%, #888888 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.hero p {
    font-size: 1.2rem;
    color: var(--gray-light);
    max-width: 750px;
    margin: 0 auto 40px;
}

.hero-buttons {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 60px;
    flex-wrap: wrap;
}

.hero-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 40px;
}

.stat-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 25px 20px;
    backdrop-filter: blur(8px);
    transition: var(--transition);
}

.stat-card:hover {
    transform: translateY(-8px);
    border-color: var(--white);
    box-shadow: 0 10px 30px rgba(255, 255, 255, 0.1);
}

.stat-card i {
    font-size: 2rem;
    margin-bottom: 12px;
}

.stat-card h3 {
    font-size: 1.6rem;
    font-weight: 800;
    margin-bottom: 4px;
}

.stat-card p {
    font-size: 0.9rem;
    color: var(--gray-muted);
    margin: 0;
}

/* Seções Gerais */
.section {
    padding: 100px 0;
    position: relative;
}

.bg-darker {
    background: rgba(0, 0, 0, 0.65);
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
    backdrop-filter: blur(5px);
}

.section-header {
    text-align: center;
    max-width: 750px;
    margin: 0 auto 60px;
}

.subtitle {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 2px;
    color: var(--gray-muted);
    margin-bottom: 12px;
}

.section-header h2 {
    font-size: clamp(1.8rem, 3.5vw, 2.6rem);
    margin-bottom: 16px;
}

.section-header p {
    color: var(--gray-light);
    font-size: 1.05rem;
}

/* Grid de Serviços */
.grid-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px;
}

.card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 35px 30px;
    transition: var(--transition);
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
}

.interactive-card {
    cursor: pointer;
}

.interactive-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
    transition: 0.5s;
}

.interactive-card:hover::before {
    left: 100%;
}

.interactive-card:hover {
    transform: translateY(-10px);
    border-color: var(--white);
    box-shadow: 0 15px 35px rgba(255, 255, 255, 0.12);
}

.card-icon {
    width: 65px;
    height: 65px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    margin-bottom: 24px;
    position: relative;
}

.signal-warning {
    position: absolute;
    top: -8px;
    right: -8px;
    background: var(--white);
    color: var(--bg-pure);
    width: 26px;
    height: 26px;
    border-radius: 50%;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
}

.card h3 {
    font-size: 1.35rem;
    margin-bottom: 14px;
}

.card p {
    color: var(--gray-light);
    font-size: 0.95rem;
    margin-bottom: 20px;
}

.card-list {
    list-style: none;
    margin-bottom: 28px;
    flex-grow: 1;
}

.card-list li {
    font-size: 0.9rem;
    color: var(--gray-muted);
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.card-list li i {
    color: var(--white);
    font-size: 0.85rem;
}

.card-btn {
    background: transparent;
    color: var(--white);
    border: 1px solid var(--border-color);
    padding: 12px 18px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: var(--transition);
    width: 100%;
}

.interactive-card:hover .card-btn {
    background: var(--white);
    color: var(--bg-pure);
    border-color: var(--white);
}

/* Novo CTA Central de WhatsApp */
.center-whatsapp-cta {
    margin-top: 50px;
    text-align: center;
    padding: 30px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px dashed var(--border-color);
}

.center-whatsapp-cta p {
    margin-bottom: 18px;
    font-size: 1.05rem;
    color: var(--gray-light);
}

/* Seção de Suporte */
.suporte-wrapper {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 40px;
    align-items: start;
}

.suporte-info {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 35px;
}

.suporte-info h3 {
    font-size: 1.4rem;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.suporte-info > p {
    color: var(--gray-light);
    margin-bottom: 30px;
}

.info-item {
    display: flex;
    gap: 18px;
    margin-bottom: 24px;
    align-items: flex-start;
}

.info-icon {
    width: 45px;
    height: 45px;
    border-radius: 10px;
    background: rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
}

.info-item h4 {
    font-size: 1rem;
    margin-bottom: 4px;
}

.info-item p {
    color: var(--gray-muted);
    font-size: 0.9rem;
}

.info-whatsapp-cta {
    margin-top: 25px;
    padding-top: 20px;
    border-top: 1px solid var(--border-color);
}

.suporte-form-box {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 35px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
}

.suporte-form-box h3 {
    font-size: 1.4rem;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.form-group {
    margin-bottom: 18px;
}

.form-group label {
    display: block;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 8px;
    color: var(--gray-light);
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 13px 16px;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--white);
    font-family: inherit;
    font-size: 0.95rem;
    transition: var(--transition);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--white);
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.25);
}

.form-group select option {
    background: #111;
    color: #fff;
}

/* Seção Empresa */
.empresa-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
}

.empresa-card {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 30px;
}

.empresa-card h3 {
    font-size: 1.25rem;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 10px;
}

.dados-lista {
    list-style: none;
}

.dados-lista li {
    margin-bottom: 14px;
    font-size: 0.95rem;
    color: var(--gray-light);
    line-height: 1.5;
}

.dados-lista strong {
    color: var(--white);
}

.dados-lista a {
    color: var(--white);
    text-decoration: underline;
}

/* Política de Privacidade */
.privacidade-box {
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    padding: 40px;
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 40px;
}

.privacidade-nav {
    background: rgba(0,0,0,0.5);
    padding: 25px;
    border-radius: 12px;
    border: 1px solid var(--border-color);
    height: fit-content;
    position: sticky;
    top: 100px;
}

.privacidade-nav strong {
    display: block;
    margin-bottom: 15px;
    font-size: 0.95rem;
}

.privacidade-nav ul {
    list-style: none;
}

.privacidade-nav li {
    margin-bottom: 10px;
}

.privacidade-nav a {
    color: var(--gray-muted);
    text-decoration: none;
    font-size: 0.88rem;
    transition: var(--transition);
}

.privacidade-nav a:hover {
    color: var(--white);
    padding-left: 5px;
}

.privacidade-texto h3 {
    font-size: 1.25rem;
    margin-top: 30px;
    margin-bottom: 12px;
    color: var(--white);
}

.privacidade-texto h3:first-child {
    margin-top: 0;
}

.privacidade-texto p {
    color: var(--gray-light);
    font-size: 0.95rem;
    margin-bottom: 16px;
    text-align: justify;
}

.privacidade-texto ul {
    margin-left: 20px;
    margin-bottom: 20px;
    color: var(--gray-light);
}

.privacidade-texto li {
    margin-bottom: 8px;
    font-size: 0.95rem;
}

.privacidade-texto a {
    color: var(--white);
}

/* Rodapé */
footer {
    background: #000000;
    border-top: 1px solid var(--border-color);
    padding-top: 60px;
}

.footer-content {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1.2fr;
    gap: 40px;
    padding-bottom: 50px;
}

.footer-col h4 {
    font-size: 1.1rem;
    margin-bottom: 18px;
    color: var(--white);
}

.footer-col p {
    color: var(--gray-muted);
    font-size: 0.9rem;
    margin-bottom: 12px;
}

.cnpj-footer {
    font-weight: 700;
    color: var(--white);
    margin-top: 15px;
}

.footer-col ul {
    list-style: none;
}

.footer-col ul li {
    margin-bottom: 12px;
    color: var(--gray-muted);
    font-size: 0.9rem;
}

.footer-col ul li a {
    color: var(--gray-muted);
    text-decoration: none;
    transition: var(--transition);
}

.footer-col ul li a:hover {
    color: var(--white);
}

.footer-bottom {
    border-top: 1px solid var(--border-color);
    padding: 22px 0;
    text-align: center;
    font-size: 0.85rem;
    color: var(--gray-muted);
}

/* NOVO: Botão Flutuante de WhatsApp */
.whatsapp-floating {
    position: fixed;
    bottom: 28px;
    right: 28px;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--white);
    color: var(--bg-pure);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    text-decoration: none;
    z-index: 9999;
    box-shadow: 0 8px 30px rgba(255, 255, 255, 0.35);
    transition: var(--transition);
    animation: floatPulse 2.5s infinite;
}

.whatsapp-floating:hover {
    transform: scale(1.12) translateY(-4px);
    box-shadow: 0 12px 40px rgba(255, 255, 255, 0.6);
}

.whatsapp-floating .floating-tooltip {
    position: absolute;
    right: 78px;
    background: var(--white);
    color: var(--bg-pure);
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 700;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transform: translateX(10px);
    transition: var(--transition);
    box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.whatsapp-floating:hover .floating-tooltip {
    opacity: 1;
    transform: translateX(0);
}

/* Animações */
@keyframes pulseBorder {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.3); }
    50% { box-shadow: 0 0 15px 2px rgba(255, 255, 255, 0.15); }
}

@keyframes floatPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.6), 0 8px 30px rgba(255,255,255,0.3); }
    50% { box-shadow: 0 0 0 16px rgba(255, 255, 255, 0), 0 8px 30px rgba(255,255,255,0.5); }
}

/* Responsividade */
@media (max-width: 992px) {
    .suporte-wrapper,
    .privacidade-box,
    .footer-content {
        grid-template-columns: 1fr;
    }
    .privacidade-nav {
        position: static;
    }
    .nav-links {
        display: none;
        position: absolute;
        top: 80px;
        left: 0;
        width: 100%;
        background: #000;
        flex-direction: column;
        padding: 20px;
        border-bottom: 1px solid var(--border-color);
        gap: 15px;
    }
    .nav-links.active {
        display: flex;
    }
    .menu-toggle {
        display: block;
    }
    .btn-whatsapp {
        display: none;
    }
}

@media (max-width: 576px) {
    .hero {
        padding-top: 130px;
    }
    .section {
        padding: 70px 0;
    }
    .privacidade-box {
        padding: 25px 20px;
    }
    .whatsapp-floating {
        width: 56px;
        height: 56px;
        font-size: 1.7rem;
        bottom: 20px;
        right: 20px;
    }
    .whatsapp-floating .floating-tooltip {
        display: none;
    }
}
