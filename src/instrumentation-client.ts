import posthog from "posthog-js";

// PostHog: el contador de SolvEat. Cuenta visitas, clics y nuestros eventos propios.
// La clave de PostHog es pública por diseño (NEXT_PUBLIC_), vive en .env.local y en Vercel.
// Privacidad: no mandamos correos ni nombres, y no grabamos la pantalla.
const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (clave) {
  try {
    posthog.init(clave, {
      api_host: "/ingest", // pasa por SolvEat para que los bloqueadores no lo frenen
      ui_host: "https://us.posthog.com",
      defaults: "2026-08-30",
      person_profiles: "identified_only",
      disable_session_recording: true,
    });
  } catch {
    // Si PostHog falla, SolvEat sigue funcionando igual.
  }
}
