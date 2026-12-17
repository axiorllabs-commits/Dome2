import React from 'react';
import './MetodoAssinatura.css';

export default function MetodoAssinatura() {
  return (
    <section className="dome-metodo-novo" aria-labelledby="metodo">
      <div className="dm-container">
        <header className="dm-header">
          <div className="dm-intro-title">
            <h2 id="metodo">Método Assinatura DOME</h2>
            <p className="dm-question">O que você gostaria de melhorar no seu rosto? E o que faz questão de preservar?</p>
          </div>
          <div className="dm-intro-copy">
            <p>Essas duas perguntas orientam a avaliação do Método Assinatura DOME.</p>
            <p>
              Na consulta, eu avalio seu rosto de frente, de perfil e em movimento. Observo a qualidade
              da pele, as proporções e a sua expressão para definir quais cuidados fazem sentido, por
              onde começar e o que pode ser combinado. O método reúne quatro protocolos, cada um com uma
              finalidade.
            </p>
          </div>
        </header>

        <div className="dm-protocolos">
          <article className="dm-card">
            <div className="dm-icone" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M4 32 Q32 5 60 32 Q32 59 4 32Z" />
                <circle cx="32" cy="32" r="11" />
                <path d="M14 19 L10 12 M32 12 V5 M50 19 L54 12" />
              </svg>
            </div>

            <div className="dm-conteudo">
              <h3>
                <strong>Descanso</strong>
                <span>Suavizar a aparência de cansaço</span>
              </h3>

              <p>
                O cuidado se concentra na região dos olhos. A proposta é trazer leveza ao olhar e
                preservar a expressão.
              </p>
            </div>
          </article>

          <article className="dm-card">
            <div className="dm-icone" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M32 5 Q34 29 59 32 Q34 35 32 59 Q29 35 5 32 Q29 29 32 5Z" />
              </svg>
            </div>

            <div className="dm-conteudo">
              <h3>
                <strong>Qualidade de Pele</strong>
                <span>Recuperar o viço</span>
              </h3>

              <p>
                O foco está na textura, na hidratação, na luminosidade e na firmeza. A avaliação
                define quais desses aspectos merecem atenção no seu caso.
              </p>
            </div>
          </article>

          <article className="dm-card">
            <div className="dm-icone" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M6 10 Q10 38 22 50 Q32 61 42 50 Q54 38 58 10" />
                <path d="M21 33 Q27 25 32 29 Q37 25 43 33 Q32 44 21 33Z" />
              </svg>
            </div>

            <div className="dm-conteudo">
              <h3>
                <strong>Contorno</strong>
                <span>Valorizar o desenho do rosto</span>
              </h3>

              <p>
                O protocolo considera como as maçãs do rosto, a mandíbula e o queixo se relacionam. O
                objetivo é dar definição aos pontos que favorecem as proporções da face.
              </p>
            </div>
          </article>

          <article className="dm-card">
            <div className="dm-icone" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M26 3 Q38 9 36 21 L46 32 L37 35 L40 40 L36 44 Q38 51 27 50 L23 61" />
                <path d="M20 61 Q19 51 27 50" />
              </svg>
            </div>

            <div className="dm-conteudo">
              <h3>
                <strong>Perfil</strong>
                <span>Equilibrar os traços vistos de lado</span>
              </h3>

              <p>
                Avalio testa, nariz, lábios e queixo em conjunto para identificar onde um ajuste
                pontual pode valorizar o perfil.
              </p>
            </div>
          </article>
        </div>

        <div className="dm-assinatura">
          <h2>A assinatura</h2>

          <div className="dm-assinatura-copy">
          <p>
            O Método Assinatura DOME tem três etapas: avaliação, planejamento e acompanhamento. Na
            consulta, eu avalio seu rosto de frente, de perfil e em movimento. A partir do que você
            quer melhorar, defino quais protocolos indicar, quais podem ser combinados e em que ordem
            realizá-los. Nos retornos, avalio a resposta ao tratamento e ajusto o plano quando
            necessário.
          </p>

          <p>
            O objetivo é um resultado completo, em que a melhora do olhar, da pele, do contorno ou do
            perfil faça sentido no conjunto do rosto, com seus traços e sua expressão preservados.
          </p>

          <p>
            A assinatura do método é um resultado completo e natural, que valoriza seus traços para
            que você se sinta mais confiante com a sua aparência e continue se reconhecendo no
            espelho.
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
