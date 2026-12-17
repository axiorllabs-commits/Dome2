import React, { useEffect } from 'react';
import MetodoAssinatura from '../components/MetodoAssinatura/MetodoAssinatura.jsx';
import PerguntasFrequentes from '../components/PerguntasFrequentes/PerguntasFrequentes.jsx';
import { connectWhatsAppButtons } from '../utils/whatsapp.js';
import logoMetodo from '../assets/images/logo-metodo.png';
import simboloMetodo from '../assets/images/simbolo-metodo.png';
import retratoDrLuddi from '../assets/images/dr-luddi-recorte.webp';
import comparacao1 from '../assets/images/comparacao-1.webp';
import comparacao2 from '../assets/images/comparacao-2.webp';
import comparacao3 from '../assets/images/comparacao-3.webp';
import comparacao4 from '../assets/images/comparacao-4.webp';
import comparacao5 from '../assets/images/comparacao-5.webp.png';
import comparacao6 from '../assets/images/comparacao-6.webp.jpeg';

const comparisonCases = [
  comparacao1,
  comparacao2,
  comparacao3,
  comparacao4,
  comparacao5,
  comparacao6,
];

export default function HomePage() {
  useEffect(() => connectWhatsAppButtons(document.getElementById('root')), []);

  return (
    <>
      <main className="site-frame" id="inicio">
        <nav className="site-nav" aria-label="Menu principal">
          <a className="nav-brand" href="#inicio" aria-label="Método Assinatura DOME — Início">
            <img src={logoMetodo} alt="Método Assinatura por Dr. Luddi Oliveira" />
          </a>
          <div className="nav-links">
            <a href="#comparacoes">Resultados</a>
            <a href="#metodo">Método Assinatura</a>
            <a href="#dr-luddi">Dr. Luddi Oliveira</a>
            <a href="#perguntas-frequentes">Perguntas frequentes</a>
          </div>
          <a className="cta nav-cta" data-whatsapp="" href="#whatsapp-status">Agendar avaliação <span aria-hidden="true">↗</span></a>
        </nav>
        <header className="hero" aria-labelledby="titulo">
          <div className="hero-panel">
            <img
              className="hero-logo"
              src={logoMetodo}
              alt="Método Assinatura por Dr. Luddi Oliveira"
            />
            <h1 id="titulo">
              Sua beleza é a
              <br />
              nossa assinatura.
            </h1>
            <a className="cta" data-whatsapp="" href="#whatsapp-status">
              Agendar pelo WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <section className="results shell" aria-labelledby="comparacoes">
          <h2 id="comparacoes">
            Antes e depois do Método Assinatura
          </h2>
          <div className="gallery">
            {comparisonCases.map((image, index) => (
              <figure className="comparison" key={image}>
                <img
                  src={image}
                  width={index < 4 ? 1254 : 1080}
                  height={index < 4 ? 1254 : 1350}
                  alt={`Caso ${index + 1}: retratos de antes à esquerda e depois à direita.`}
                  loading="lazy"
                />
                <figcaption>
                  <span>Antes</span>
                  <span>Depois</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <MetodoAssinatura />

        <section className="about" aria-labelledby="dr-luddi">
          <div className="shell about-grid">
            <div className="about-header">
              <h2 id="dr-luddi">
                <span className="about-kicker">Conheça o</span>
                <span className="about-name">Dr. Luddi Oliveira</span>
              </h2>
              <p className="credentials">
                <span className="credentials-role">Cirurgião Plástico</span>
                <span className="credentials-sep" aria-hidden="true" />
                <span className="credentials-reg">CRM-MG 58.918 | RQE 43.888</span>
              </p>
            </div>

            <div className="about-media">
              <img
                className="portrait"
                src={retratoDrLuddi}
                width="865"
                height="1232"
                alt="Dr. Luddi Oliveira"
                loading="lazy"
              />
            </div>

            <div className="about-bio">
              <p>
                Dr. Luddi Oliveira é cirurgião plástico, formado em Medicina pela UFMG e em Cirurgia
                Plástica pelo Hospital das Clínicas da UFMG.
              </p>
              <p>
                À frente do núcleo de Cosmiatria do DOME, desenvolveu uma técnica própria de
                rinomodelação e idealizou o Rino Experience, o maior curso de rinomodelação do mundo.
              </p>
              <p>
                Ministra aulas para médicos no Brasil e no exterior e atua como speaker de grandes
                empresas do setor de estética, entre elas Galderma, Classys (em parceria com a
                MedSystems) e Ilikia.
              </p>
            </div>
          </div>
        </section>

        <section className="contact" aria-labelledby="agendamento">
          <div className="contact-panel">
            <img src={simboloMetodo} alt="" />
            <div className="contact-copy">
              <h2 id="agendamento">Agende sua avaliação</h2>
              <p>
                Fale com a equipe do DOME Núcleo Avançado.
              </p>
              <a className="cta" data-whatsapp="" href="#whatsapp-status">
                Agendar avaliação <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <PerguntasFrequentes />
      </main>
      <p className="whatsapp-status shell" id="whatsapp-status" role="status" />
    </>
  );
}
