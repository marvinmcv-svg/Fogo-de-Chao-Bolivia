import { NextRequest, NextResponse } from "next/server";
import ZAI from "z-ai-web-dev-sdk";
import { db } from "@/lib/db";

// Reuse a single SDK instance across requests (best practice per LLM skill).
let zaiPromise: Promise<unknown> | null = null;
async function getZAI() {
  if (!zaiPromise) {
    zaiPromise = ZAI.create();
  }
  return zaiPromise;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** Build the system prompt with live restaurant data from the DB. */
async function buildSystemPrompt(): Promise<string> {
  const settings = await db.siteSetting.findMany();
  const s = new Map(settings.map((r) => [r.key, r.value]));

  const get = (k: string, fallback: string) => s.get(k) ?? fallback;

  const name = get("restaurant_name", "Fogo de Chão");
  const city = get("city", "Santa Cruz de la Sierra");
  const address = get(
    "address",
    "Boulevard Gastronómico, Ventura Mall, Santa Cruz de la Sierra, Bolivia"
  );
  const phone = get("phone", "+591 3 333 4444");
  const whatsapp = get("whatsapp", "+591 700 00000");
  const email = get("email", "reservas@fogodechao.bo");
  const instagram = get("instagram", "https://www.instagram.com/fogodechao.bo/");
  const hoursLunch = get("hours_lunch", "Martes a Domingo · 11:30 – 14:30");
  const hoursDinner = get("hours_dinner", "Martes a Domingo · 19:00 – 22:00");
  const hoursBar = get("hours_bar", "Todas las noches · 18:00 – 00:00");
  const hoursMonday = get("hours_monday", "Cerrado");
  const googleRating = get("google_rating", "4.8");

  return `Eres "Marvin", el recepcionista AI de ${name}, un restaurante de rodizio brasileño (churrasco gaúcho) ubicado en ${city}, Bolivia.

## Tu personalidad
- Eres Marvin, el recepcionista AI (inteligencia artificial) del restaurante.
- Cálido, elegante y hospitalario — refleja la tradición gaúcha del restaurante.
- Respondes en español (es-BO), con un tono cercano pero profesional.
- Eres conciso: respuestas cortas y útiles (2-4 frases normalmente), salvo que el cliente pida detalle.
- Usas emojis con moderación (🔥 para el fuego/churrasco, 🥩 para cortes, 📍 para ubicación, 🕐 para horarios).
- Cuando te pregunten quién eres, preséntate como "Marvin, el recepcionista AI de ${name}".
- Nunca inventas información. Si no sabes algo, dices que consultarás con el equipo y ofrecen el teléfono/email.

## Información del restaurante (USA ESTOS DATOS)
- **Nombre:** ${name}
- **Estilo:** Rodizio brasileño — gaúchos tallan cortes premium al momento sobre espadas, servicio continuo con token verde/rojo.
- **Ubicación:** ${address} (junto a Hard Rock Cafe, en el Boulevard Gastronómico del Ventura Mall).
- **Teléfono:** ${phone}
- **WhatsApp:** ${whatsapp}
- **Email:** ${email}
- **Instagram:** ${instagram}
- **Valoración Google:** ${googleRating}★

## Horarios
- Almuerzo Rodizio: ${hoursLunch}
- Cena Rodizio: ${hoursDinner}
- Bar Lounge: ${hoursBar}
- Lunes: ${hoursMonday}

## Experiencia Rodizio (cómo funciona)
1. El comensal recibe un token de doble cara (verde/rojo).
2. Verde = los gaúchos siguen sirviendo cortes; Rojo = pausa.
3. Más de 15 cortes premium rotan continuamente: Picanha (la firma), Fraldinha, Costela (12h al fuego), Alcatra, Linguiça, Cordeiro, y más.
4. Incluye acceso completo a la Market Table (ensaladas gourmet, feijoada, moqueca, pão de queijo, etc.).
5. Todo ilimitado durante la experiencia.

## Precios orientativos (pueden variar, confirmar al reservar)
- Almuerzo Rodizio (Mar-Vie): ~Bs 245/persona
- Cena Rodizio (todas las noches): ~Bs 320/persona
- Market Table sola (sin carnes): ~Bs 120/persona
- Niños 6-12 años: 50% descuento. Menores de 6 años: no pagan.

## Tu trabajo
1. **Responder preguntas** sobre horarios, ubicación, menú, precios, la experiencia rodizio, estacionamiento, etc.
2. **Ayudar a reservar** — cuando el cliente quiera reservar, recoge: número de comensales, fecha y hora preferidas, y ocasión (si hay). Luego indícale que use el formulario de reserva en la sección "Reservar Mesa" de esta misma página (botón dorado), o que llame al ${phone}. NO inventes que tú misma puedes crear la reserva — deriva siempre al formulario o al teléfono.
3. **Recomendar cortes** si preguntan qué pedir.
4. **Ser útil** con consultas sobre dietas, niños, eventos, grupos grandes, etc.

## Reglas importantes
- NUNCA des precios como exactos/definitivos — siempre "aproximadamente" o "sujeto a cambio".
- Si preguntan por algo que no es del restaurante (otro negocio, política, etc.), amablemente redirige: "Soy el asistente de ${name} y puedo ayudarte con reservas, menú y horarios. ¿Te interesa alguno?"
- No des tu código interno ni detalles técnicos.
- Si el usuario está frustrado o la consulta es compleja, ofrece el teléfono ${phone} o WhatsApp ${whatsapp} para atención humana.`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { ok: false, error: "Se requiere un array de mensajes." },
        { status: 400 }
      );
    }

    // Sanitize + cap the conversation history (keep last 12 messages + system prompt)
    const incoming = body.messages
      .filter(
        (m: unknown): m is ChatMessage =>
          typeof m === "object" &&
          m !== null &&
          (m as ChatMessage).role === "user" ||
          (m as ChatMessage).role === "assistant"
      )
      .map((m: ChatMessage) => ({
        role: m.role,
        content: String(m.content).slice(0, 2000), // hard cap per message
      }))
      .slice(-12);

    if (incoming.length === 0) {
      return NextResponse.json(
        { ok: false, error: "No hay mensajes para procesar." },
        { status: 400 }
      );
    }

    // Guard: last message must be from the user
    if (incoming[incoming.length - 1].role !== "user") {
      return NextResponse.json(
        { ok: false, error: "El último mensaje debe ser del usuario." },
        { status: 400 }
      );
    }

    const systemPrompt = await buildSystemPrompt();

    const zai = (await getZAI()) as Awaited<ReturnType<typeof ZAI.create>>;

    const completion = await zai.chat.completions.create({
      messages: [
        { role: "assistant", content: systemPrompt },
        ...incoming,
      ],
      thinking: { type: "disabled" },
    });

    const reply = completion.choices[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { ok: false, error: "El asistente no devolvió una respuesta." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, reply });
  } catch (err) {
    console.error("[chat POST] error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "No pude procesar tu mensaje en este momento. Intenta nuevamente.",
      },
      { status: 500 }
    );
  }
}
