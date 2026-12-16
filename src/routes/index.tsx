import { createFileRoute } from "@tanstack/react-router";
import kitchenImage from "../assets/kitchen-night.png.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Método Ocho — Tu plan de ayuno personalizado" },
      {
        name: "description",
        content: "Responde este test gratuito de 2 minutos y recibe tu plan de ayuno personalizado.",
      },
      { property: "og:title", content: "Método Ocho — Tu plan de ayuno personalizado" },
      {
        property: "og:description",
        content: "Responde este test gratuito de 2 minutos y recibe tu plan de ayuno personalizado.",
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
        <h1>
          Este <em>Método de Ayuno Adaptado</em> está ayudando a Hombres y Mujeres a{" "}
          <em>bajar de peso en 28 días</em> sin pasar hambre
        </h1>
        <img
          className="hero-img intro-img"
          src={kitchenImage.url}
          alt="Silueta de una persona frente a una nevera abierta en una cocina oscura por la noche."
          width={1008}
          height={1792}
          fetchPriority="high"
        />
        <p className="sub intro-sub">
          Responde este <em>test gratuito</em> de solo 2 minutos y recibe tu <em>plan personalizado</em> 👇
        </p>
        <a className="quiz-button pulse" href={QUIZ_URL}>
          ¡QUIERO APRENDER TAMBIÉN! 😱
        </a>
      </main>
    </div>
  );
}
