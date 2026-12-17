import React, { useState } from 'react';
import './PerguntasFrequentes.css';

const faqItems = [
  {
    id: 'naturalidade',
    number: '01',
    question: 'Meu rosto vai ficar artificial ou perder suas características?',
    answer:
      'A naturalidade é um dos princípios do Método Assinatura, que busca valorizar a beleza individual, preservando os traços e as expressões de cada rosto.',
  },
  {
    id: 'indicacao-protocolo',
    number: '02',
    question: 'Como saber qual protocolo é indicado para mim?',
    answer:
      'A indicação é definida após uma avaliação médica, considerando as características faciais, as necessidades e os objetivos de cada paciente.',
  },
  {
    id: 'duracao-resultados',
    number: '03',
    question: 'Quanto tempo duram os resultados do Método Assinatura?',
    answer:
      'A duração varia conforme os procedimentos realizados, a resposta do organismo e os hábitos de vida de cada paciente.',
  },
  {
    id: 'retorno-atividades',
    number: '04',
    question: 'Preciso me afastar das minhas atividades após o tratamento?',
    answer:
      'A maioria dos procedimentos permite o retorno à rotina em pouco tempo, respeitando os cuidados específicos de cada tratamento.',
  },
  {
    id: 'investimento',
    number: '05',
    question: 'Qual é o investimento para realizar o Método Assinatura?',
    answer:
      'O investimento é definido após a avaliação médica, de acordo com os protocolos indicados para cada paciente.',
  },
];

export default function PerguntasFrequentes() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="dome-faq" aria-labelledby="perguntas-frequentes">
      <div className="faq-container">
        <header className="faq-header">
          <h2 id="perguntas-frequentes">Perguntas Frequentes</h2>
        </header>

        <ul className="faq-lista">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <li className="faq-item" key={item.id} data-open={isOpen}>
                <button
                  type="button"
                  id={buttonId}
                  className="faq-pergunta"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                >
                  <span className="faq-titulo">{item.question}</span>
                  <span className="faq-icone" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <line x1="4" y1="10" x2="16" y2="10" />
                      <line className="faq-linha-v" x1="10" y1="4" x2="10" y2="16" />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-painel"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
