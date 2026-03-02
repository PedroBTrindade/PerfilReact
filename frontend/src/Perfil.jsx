import React from "react";
import "./Perfil.css";
import { FaJava, FaJs, FaHtml5, FaLinkedin } from "react-icons/fa";

function Perfil() {
  return (
    <div className="perfil-container">
      <div className="perfil-content">

        <div className="foto-container">
          <img 
            src="/perfil.jpg" 
            alt="Foto de Perfil"
            className="foto-perfil"
          />
        </div>

        <h1>Perfil Profissional</h1>
        <h2>Pedro Trindade</h2>

        <p>
          <strong>Senai:</strong> Desenvolvimento de Sistemas 
        </p>

        <p>
          <strong>Experiência:</strong> Desenvolvedor Front-end com 2 anos de experiência em React.
        </p>

        <p><strong>Habilidades:</strong></p>

        <ul className="skills-list">
          <li>
            <FaJava className="skill-icon" color="#07baf0" />
            Java
          </li>

          <li>
            <FaJs className="skill-icon" color="#F7DF1E" />
            JavaScript
          </li>

          <li>
            <FaHtml5 className="skill-icon" color="#E34C26" />
            HTML & CSS
          </li>
        </ul>

        <p className="linkedin">
          <FaLinkedin className="skill-icon" />
          <a
            href="https://www.linkedin.com/in/pedro-trindade-35650035a/"
            target="_blank"
            rel="noreferrer"
          >
            Meu LinkedIn
          </a>
        </p>

      </div>
    </div>
  );
}

export default Perfil;