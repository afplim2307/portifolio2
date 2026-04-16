import React from 'react';

function ProjectCard({ titulo, descricao, link, imagem }) {
  return (
    <div className="project-card">
      <div className="project-img">
        <img src={imagem} alt={titulo} />
      </div>
      <div className="project-info">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <div className="project-tags">
          <span>React</span>
        </div>
        <a href={link} target="_blank" rel="noopener noreferrer" className="contact-card">
          <i className="fab fa-github"></i> <span>Ver repositório</span>
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;