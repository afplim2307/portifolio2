import React, { useState, useEffect } from 'react';
import ProjectCard from './assets/components/ProjectCard'; // ✅ caminho definitivamente correto
import perfil from './assets/perfil.jpeg';
import projet from './assets/projet.jpeg';

import './index.css';

// ✅ Instale e importe o FontAwesome:

// Depois adicione no seu index.js:
// import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const [menuActive, setMenuActive] = useState(false);
  const [typeText, setTypeText] = useState('');
  const [activeNav, setActiveNav] = useState('home');

  // Efeito máquina de escrever
  useEffect(() => {
    const texts = [
      'Em formação tecnólogo em Sistemas para Internet',
      'Diretor do CETI Menino João Pedro',
      'Vereador do município de Curralinhos'
    ];
    let idx = 0, charIdx = 0, deleting = false;
    let timeoutId;

    const typeWrite = () => {
      const current = texts[idx];
      if (deleting) {
        setTypeText(current.substring(0, charIdx - 1));
        charIdx--;
      } else {
        setTypeText(current.substring(0, charIdx + 1));
        charIdx++;
      }
      if (!deleting && charIdx === current.length) {
        deleting = true;
        timeoutId = setTimeout(typeWrite, 1800);
        return;
      }
      if (deleting && charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % texts.length;
        timeoutId = setTimeout(typeWrite, 200);
        return;
      }
      timeoutId = setTimeout(typeWrite, deleting ? 50 : 90);
    };
    typeWrite();
    return () => clearTimeout(timeoutId);
  }, []);

  const toggleMenu = () => setMenuActive(!menuActive);
  const closeMenu = () => setMenuActive(false);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMenu();
    }
  };

  // Atualizar nav ativa no scroll
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const handleScroll = () => {
      let current = '';
      const scrollPos = window.scrollY + 150;
      sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
          current = sec.getAttribute('id');
        }
      });
      if (current) setActiveNav(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Revelar seções com Intersection Observer
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.15 });
    sections.forEach(s => observer.observe(s));
    const homeSection = document.getElementById('home');
    if (homeSection) homeSection.classList.add('visible');
    return () => observer.disconnect();
  }, []);

  // Formulário WhatsApp
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const mensagem = document.getElementById('mensagem')?.value.trim();

    if (!nome || !email || !mensagem) {
      alert('Por favor, preencha todos os campos (nome, e-mail e mensagem).');
      return;
    }
    const emailPattern = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    if (!emailPattern.test(email)) {
      alert('Digite um e-mail válido (exemplo: nome@dominio.com).');
      return;
    }
    const whatsappNumber = '558694715732'; // Substitua pelo seu número
    const texto = `*Novo contato do portfólio*%0A%0A*Nome:* ${encodeURIComponent(nome)}%0A*E-mail:* ${encodeURIComponent(email)}%0A*Mensagem:*%0A${encodeURIComponent(mensagem)}%0A%0AEnviado automaticamente pelo site.`;
    const url = `https://wa.me/${whatsappNumber}?text=${texto}`;
    window.open(url, '_blank');
    alert(`Olá ${nome}, você será redirecionado ao WhatsApp para finalizar o envio.`);
  };

  const projects = [
    {
      titulo: 'Projeto em Teste',
      descricao: 'Em desenvolvimento – em breve mais novidades.',
      link: 'https://github.com/afplim2307/portifolio2',
      imagem: projet
    }
  ];

  return (
    <>
      <header>
        <div className="navbar">
          <div className="logo">Portfolio</div>
          <div className="menu-toggle" onClick={toggleMenu}>
            <i className={`fas ${menuActive ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
          <ul className={`nav-links ${menuActive ? 'active' : ''}`}>
            <li><a href="#home" className={`nav-link ${activeNav === 'home' ? 'active' : ''}`} onClick={(e) => handleSmoothScroll(e, '#home')}>Início</a></li>
            <li><a href="#sobre" className={`nav-link ${activeNav === 'sobre' ? 'active' : ''}`} onClick={(e) => handleSmoothScroll(e, '#sobre')}>Sobre</a></li>
            <li><a href="#projetos" className={`nav-link ${activeNav === 'projetos' ? 'active' : ''}`} onClick={(e) => handleSmoothScroll(e, '#projetos')}>Projetos</a></li>
            <li><a href="#contato" className={`nav-link ${activeNav === 'contato' ? 'active' : ''}`} onClick={(e) => handleSmoothScroll(e, '#contato')}>Contato</a></li>
          </ul>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-content">
            <div className="hero-text">
              <span className="badge"><i className="fas fa-code"></i> Antonio Francisco Pereira Lima</span>
              <h1>Transformo <span className="highlight">ideias</span> em soluções</h1>
              <div className="typewriter">{typeText}</div>
              <a href="#projetos" className="btn" onClick={(e) => handleSmoothScroll(e, '#projetos')}>Explorar projetos</a>
            </div>
            <div className="hero-image">
              <img src={perfil} alt="foto de perfil" />
            </div>
          </div>
        </section>

        <section id="sobre">
          <div className="container">
            <h2>Sobre mim</h2>
            <div className="about-grid">
              <div className="about-img">
                <img src={perfil} alt="foto de perfil" />
              </div>
              <div className="about-text">
                <p>Sou Antonio Francisco Pereira Lima, graduado em Pedagogia pela FAMEP, Formado em Normal Superior pela UESPI, com especialização em Psicopedagogia, Pós‑graduado em Gestão e Supervisão Escolar, consolidando minha atuação na área educacional.
                Sou atual vereador do município de Curralinhos, Piauí, na legislatura de 2025 a 2028, contribuindo para o desenvolvimento da educação e da comunidade.
                Atualmente, exerço a função de Diretor do CETI Menino João Pedro, trabalhando com compromisso na promoção de uma educação pública de qualidade.</p>
                <div className="skills">
                  <span>HTML</span><span>CSS</span><span>JS</span>
                </div>
                <a href="#contato" className="btn" style={{ background: '#334155' }} onClick={(e) => handleSmoothScroll(e, '#contato')}>Vamos criar algo <i className="fas fa-rocket"></i></a>
              </div>
            </div>
          </div>
        </section>

        <section id="projetos">
          <div className="container">
            <h2>Projetos recentes</h2>
            <div className="projects-grid">
              {projects.map((proj, index) => (
                <ProjectCard key={index} titulo={proj.titulo} descricao={proj.descricao} link={proj.link} imagem={proj.imagem} />
              ))}
            </div>
          </div>
        </section>

        <section id="contato">
          <div className="container">
            <h2>Vamos conversar</h2>
            <div className="contact-container">
              <p style={{ textAlign: 'center', maxWidth: '550px' }}>Preencha seus dados e clique no botão: sua mensagem será enviada diretamente para meu WhatsApp. Responderei o mais rápido possível!</p>
              <form className="contact-form" onSubmit={handleWhatsAppSubmit}>
                <div className="form-group">
                  <label><i className="fas fa-user"></i> Nome completo</label>
                  <input type="text" id="nome" placeholder="Seu nome" required />
                </div>
                <div className="form-group">
                  <label><i className="fas fa-envelope"></i> E-mail</label>
                  <input type="email" id="email" placeholder="voce@exemplo.com" required />
                </div>
                <div className="form-group">
                  <label><i className="fas fa-comment"></i> Mensagem</label>
                  <textarea id="mensagem" placeholder="Fale sobre seu projeto, dúvida ou orçamento..." rows="4" required></textarea>
                </div>
                <button type="submit" className="btn btn-whatsapp"><i className="fab fa-whatsapp"></i> Enviar para o WhatsApp</button>
              </form>
              <div className="contact-links">
                <a href="mailto:afplimahugo767@gmail.com" className="contact-card">
                  <i className="fas fa-envelope"></i> <span>afplimahugo767@gmail.com</span>
                </a>
                <a href="https://github.com/afplim2307/portifolio2" target="_blank" rel="noopener noreferrer" className="contact-card">
                  <i className="fab fa-github"></i> <span>Antonio Francisco</span>
                </a>
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '1rem', opacity: 0.7 }}><i className="fas fa-shield-alt"></i> Seus dados são enviados via link criptografado do WhatsApp.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© 2026 Antonio Francisco Pereira Lima</p>
        </div>
      </footer>
    </>
  );
}

export default App;