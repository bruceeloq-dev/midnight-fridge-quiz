import { createFileRoute } from "@tanstack/react-router";
import kitchenImage from "../assets/kitchen-night-vivid.webp.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Método Ocho — descubra sua janela de jejum" },
      {
        name: "description",
        content: "Teste de 2 minutos que calcula sua janela alimentar personalizada.",
      },
      { property: "og:title", content: "Método Ocho — descubra sua janela de jejum" },
      {
        property: "og:description",
        content: "Teste de 2 minutos que calcula sua janela alimentar personalizada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const QUIZ_URL = "https://metodoocho.privatedigital.site/?sck=stl_04da5a6f-379d-4d5b-b40a-d8ab01877cd6";

function BrandLogo() {
  return (
    <div className="logo" role="img" aria-label="Método Ocho">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <mask id="ocho-moon">
            <rect width="48" height="48" fill="white" />
            <circle cx="29.5" cy="8.6" r="8.4" fill="black" />
          </mask>
        </defs>
        <circle cx="24" cy="13" r="10" fill="var(--logo)" mask="url(#ocho-moon)" />
        <circle cx="24" cy="35" r="11" fill="var(--brand-fill)" />
      </svg>
      <span className="wordmark" aria-hidden="true">
        <small>MÉTODO</small>
        <span>
          ocho<i />
        </span>
      </span>
    </div>
  );
}

function Index() {
  return (
    <div className="ocho-page">
      <header className="quiz-header">
        <div className="top">
          <span className="back-placeholder" aria-hidden="true" />
          <BrandLogo />
        </div>
        <div className="progress-track" aria-hidden="true">
          <i />
        </div>
      </header>

      <main className="quiz-intro">
        <span className="myth-label">MITO Nº 1 DO EMAGRECIMENTO</span>
        <h1>
          Comer de 3 em 3 horas <em>não acelera o seu metabolismo.</em>
        </h1>
        <img
          className="hero-img intro-img"
          src={kitchenImage.url}
          alt="Silhueta de uma pessoa diante de uma geladeira aberta em uma cozinha escura à noite."
          width={1200}
          height={900}
          fetchPriority="high"
        />
        <p className="sub intro-sub">
          Foi uma campanha de marketing dos anos 80. Virou lei. E é uma das razões pelas quais você volta a engordar
          toda vez que tenta.
        </p>
        <a className="quiz-button pulse" id="cta-quiz" href={QUIZ_URL}>
          COMEÇAR MEU TESTE DE 2 MINUTOS
        </a>
        <p className="microcopy">15 perguntas. Sem cadastro. Resultado na hora.</p>
      </main>
    </div>
  );
}
