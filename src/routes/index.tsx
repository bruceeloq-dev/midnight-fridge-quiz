import { createFileRoute } from "@tanstack/react-router";
import kitchenImage from "../assets/kitchen-night-vivid.webp.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Método Ocho — descubre tu ventana de ayuno" },
      {
        name: "description",
        content: "Test de 2 minutos que calcula tu ventana alimentaria personalizada.",
      },
      { property: "og:title", content: "Método Ocho — descubre tu ventana de ayuno" },
      {
        property: "og:description",
        content: "Test de 2 minutos que calcula tu ventana alimentaria personalizada.",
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
        <span className="myth-label">MITO N.º 1 DE LA PÉRDIDA DE PESO</span>
        <h1>
          ¿Comer cada 3 horas acelera tu metabolismo? <em>La verdad es que no.</em>
        </h1>
        <img
          className="hero-img intro-img"
          src={kitchenImage.url}
          alt="Silueta de una persona frente a un refrigerador abierto en una cocina oscura por la noche."
          width={1200}
          height={900}
          fetchPriority="high"
        />
        <p className="sub intro-sub">
          Fue una campaña de marketing de los años 80. Se convirtió en ley. Y es una de las razones por las que
          vuelves a engordar cada vez que lo intentas.
        </p>
        <div className="quiz-invitation">
          <p className="cta-hook">¿Y si el problema no fuera tu fuerza de voluntad?</p>
          <a className="quiz-button" id="cta-quiz" href={QUIZ_URL}>
            <span>QUIERO DESCUBRIR MI AYUNO IDEAL</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
          <p className="microcopy">Solo 2 minutos · Sin registro · Resultado al instante</p>
        </div>
      </main>
    </div>
  );
}
