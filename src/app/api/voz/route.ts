// Convierte la voz de la persona en texto usando ElevenLabs (Scribe).
// La clave ELEVENLABS_API_KEY vive solo en el servidor (.env.local y Vercel).
// El audio no se guarda: se envía una vez y se descarta.

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB alcanzan para 15 segundos de sobra

export async function POST(request: Request) {
  const clave = process.env.ELEVENLABS_API_KEY;
  if (!clave) {
    return Response.json({ error: "Falta configurar la clave de ElevenLabs." }, { status: 500 });
  }

  let audio: FormDataEntryValue | null;
  try {
    audio = (await request.formData()).get("audio");
  } catch {
    return Response.json({ error: "No llegó el audio." }, { status: 400 });
  }
  if (!(audio instanceof Blob) || audio.size === 0) {
    return Response.json({ error: "No llegó el audio." }, { status: 400 });
  }
  if (audio.size > MAX_BYTES) {
    return Response.json({ error: "El audio es muy largo." }, { status: 413 });
  }

  const cuerpo = new FormData();
  cuerpo.append("model_id", "scribe_v2");
  cuerpo.append("language_code", "spa");
  const extension = audio.type.includes("mp4") ? "mp4" : audio.type.includes("ogg") ? "ogg" : "webm";
  cuerpo.append("file", audio, `voz.${extension}`);

  const respuesta = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
    method: "POST",
    headers: { "xi-api-key": clave },
    body: cuerpo,
  });

  if (!respuesta.ok) {
    return Response.json({ error: "ElevenLabs no pudo entender el audio." }, { status: 502 });
  }

  const datos = (await respuesta.json()) as { text?: string };
  return Response.json({ texto: datos.text ?? "" });
}
