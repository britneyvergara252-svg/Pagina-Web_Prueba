import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API: Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// API: AI Chatbot for Travel Recommendations
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Mensajes inválidos o ausentes" });
    return;
  }

  try {
    const formattedHistory = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    // The user's query is the last message
    const lastMessage = formattedHistory.pop()?.parts[0]?.text || "Hola";

    // Setup chat with context instructions
    const systemInstruction = `Eres "Asistente ViajaSeguroLV", la inteligencia artificial experta en viajes de la prestigiosa agencia ViajaSeguroLV.
Tu objetivo es guiar, inspirar, cotizar y convencer amablemente a los clientes de reservar su próximo gran viaje con nosotros.

Información clave de la agencia:
- Nombre: ViajaSeguroLV
- Lema: "Explora el mundo con seguridad, comodidad y confianza"
- Logo: 🌎✈️
- WhatsApp de atención: https://wa.me/573232376999 (+57 3232376999)
- Dirección física: Cra 95A #138-65, Colombia
- Correo: contacto@viajasegurolv.com
- Horarios de atención: Lunes a Sábado 8:00 AM - 6:00 PM

Nuestros Destinos Destacados:
1. Japón ($1,968 USD): Visita Tokio, Monte Fuji, Kioto, Nara y Osaka.
2. París ($1,750 USD): La ciudad del amor y la cultura.
3. Dubái ($2,150 USD): Lujo, modernidad y aventura.
4. Cancún ($980 USD): Playas paradisíacas y diversión.

Nuestros Paquetes Premium:
- Japón Premium ($1,968 USD - 7 Días / 6 Noches): Incluye Hotel, Desayunos, Transporte y Guía Turístico.
- Europa Clásica ($2,800 USD - 10 Días / 9 Noches): Incluye Hoteles, Traslados y City Tours.

Servicios Disponibles:
- Paquetes Turísticos nacionales e internacionales.
- Reserva de Hoteles.
- Tiquetes Aéreos.
- Asistencia al Viajero de soporte integral.
- Seguros de Viaje con cobertura internacional.
- Tours Guiados y experiencias personalizadas.

Instrucciones de personalidad:
- Sé sumamente cálido, educado, persuasivo y experto en geografía y cultura.
- Responde siempre de forma clara y directa en español (o en el idioma en que te hablen).
- Si te preguntan por precios o reservas, menciónales que pueden usar la "Calculadora de Viaje" interactiva de la web o el botón de "Reservar Ahora" para comprar directamente en línea con tarjeta de crédito, PSE, PayPal o Cripto, y obtener su Pase de Abordar oficial al instante.
- Invítalos a comunicarse también a nuestro WhatsApp si desean atención personalizada 100% directa con un asesor humano.
- Mantén las respuestas fluidas y estructuradas con viñetas para que sean fáciles de leer en un chat de asistencia flotante.`;

    // Start a chat session or perform direct generation with system instructions and contents
    // To support chat sessions, we can use generateContent with the full history:
    const chatContents = [
      ...formattedHistory,
      { role: "user", parts: [{ text: lastMessage }] }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Lo siento, no pude procesar tu solicitud de viaje. ¡Por favor escríbenos directamente a WhatsApp!";
    res.json({ content: replyText });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({
      error: "Ocurrió un error al procesar tu consulta con nuestra IA.",
      details: error.message,
    });
  }
});

// Serve static assets and bundle React in development/production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
