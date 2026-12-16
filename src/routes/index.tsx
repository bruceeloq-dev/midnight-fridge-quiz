import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import kitchenImage from "../assets/kitchen-night.png.asset.json";
import { shouldShowStickyCta } from "../lib/quiz-cta";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Método Ocho — descubra sua janela de jejum" },
      { name: "description", content: "Teste de 2 minutos que calcula sua janela alimentar personalizada." },
      { property: "og:title", content: "Método Ocho — descubra sua janela de jejum" },
      { property: "og:description", content: "Teste de 2 minutos que calcula sua janela alimentar personalizada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

// Troque apenas este valor pelo endereço definitivo do quiz.
const QUIZ_URL = "#";
const CTA_TEXT = "COMEÇAR MEU TESTE DE 2 MINUTOS";

function QuizButton({ id }: { id?: string }) {
  return (
    <a id={id} href={QUIZ_URL} className="quiz-button">
      <span>{CTA_TEXT}</span>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    </a>
  );
}

const myths = [
  { myth: "Não pode ficar sem comer de manhã.", truth: "Pode. O café da manhã é opcional; a janela alimentar é que define o resultado." },
  { myth: "Beliscar acelera o metabolismo.", truth: "Beliscar aumenta a oportunidade de comer. Metabolismo é outra coisa." },
  { myth: "Jantar tarde engorda.", truth: "Jantar tarde atrapalha porque estica a janela. O horário cobra a conta, não o alimento." },
];

function Index() {
  const comparisonRef = useRef<HTMLElement>(null);
  const finalCtaRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const updateSticky = () => {
      const comparison = comparisonRef.current?.getBoundingClientRect();
      const finalCta = finalCtaRef.current?.getBoundingClientRect();
      if (!comparison || !finalCta) return;
      setShowSticky(shouldShowStickyCta(comparison.bottom, finalCta.top, finalCta.bottom, window.innerHeight));
    };
    updateSticky();
    window.addEventListener("scroll", updateSticky, { passive: true });
    window.addEventListener("resize", updateSticky);
    return () => {
      window.removeEventListener("scroll", updateSticky);
      window.removeEventListener("resize", updateSticky);
    };
  }, []);

  return (
    <main className="ocho-page">
      <section className="opening" aria-labelledby="opening-title">
        <div className="opening-image">
          <img src={kitchenImage.url} alt="Silhueta de uma pessoa diante de uma geladeira aberta em uma cozinha escura à noite." width={1008} height={1792} fetchPriority="high" />
          <div className="opening-shade" />
          <div className="opening-heading">
            <span className="myth-label">MITO Nº 1 DO EMAGRECIMENTO</span>
            <h1 id="opening-title">Comer de 3 em 3 horas não acelera o seu metabolismo.</h1>
          </div>
        </div>
        <div className="opening-copy content-inset">
          <p>Foi uma campanha de marketing dos anos 80. Virou lei. E é uma das razões pelas quais você volta a engordar toda vez que tenta.</p>
          <QuizButton id="cta-quiz" />
          <p className="microcopy">15 perguntas. Sem cadastro. Resultado na hora.</p>
        </div>
      </section>

      <div className="content-inset editorial-content">
        <section ref={comparisonRef} className="comparison editorial-section" aria-label="O que te contaram e o que acontece de verdade">
          <div>
            <h2>O QUE TE CONTARAM</h2>
            <p>Que fracionar as refeições 'mantém o metabolismo aceso', que beliscar saudável é obrigatório e que pular o lanchinho faz você perder músculo.</p>
          </div>
          <div>
            <h2>O QUE ACONTECE DE VERDADE</h2>
            <p>O gasto calórico de digerir comida é o mesmo, fracionado ou não. Comer seis vezes ao dia só ajuda o metabolismo de forma relevante se você treina em alto volume. Para a maioria, o que muda o jogo é a JANELA em que você come — não a quantidade de vezes.</p>
          </div>
        </section>

        <section className="editorial-section myths-section" aria-labelledby="myths-title">
          <h2 id="myths-title">Três frases que você já ouviu hoje</h2>
          <ol className="myth-list">
            {myths.map((item, index) => (
              <li key={item.myth}>
                <span className="item-number" aria-hidden="true">0{index + 1}</span>
                <div><p className="old-myth"><s>{item.myth}</s></p><p>{item.truth}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="editorial-section method-section" aria-labelledby="method-title">
          <h2 id="method-title">O que o Método Ocho faz diferente</h2>
          <p>Em vez de te mandar comer mais vezes, o protocolo encolhe a janela: começa em 14:10 e progride até 18:6, no seu ritmo, em 28 dias. 15 a 20 minutos por dia. Sem academia. Sem passar fome. Sem cortar carboidrato.</p>
          <ul className="method-list">
            <li>Janela que encolhe aos poucos</li>
            <li>Refeições que você já come, reorganizadas</li>
            <li>Ajuste por peso, altura e rotina</li>
          </ul>
          <p className="medical-note">Não indicado para gestantes, lactantes e pessoas com diabetes tipo 1 sem acompanhamento.</p>
        </section>

        <section className="editorial-section final-section" aria-labelledby="final-title">
          <h2 id="final-title">Antes de descobrir sua janela, precisamos saber seu ponto de partida.</h2>
          <div ref={finalCtaRef}><QuizButton id="cta-quiz-final" /></div>
          <footer>Método Ocho · conteúdo educativo, não substitui avaliação médica.</footer>
        </section>
      </div>

      {showSticky && <div className="sticky-cta" data-testid="sticky-cta"><QuizButton id="cta-quiz-sticky" /></div>}
    </main>
  );
}
