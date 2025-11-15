import { GoogleGenerativeAI } from "@google/generative-ai";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { messages, caseStudy } = await req.json();

    // Create system message with case study context
    const systemMessage = caseStudy
      ? `You are a helpful AI assistant analyzing the following case study. Use this case study as context to answer questions:

${caseStudy}

Please provide insightful answers based on the case study content. If a question is outside the scope of the case study, mention that and provide general knowledge if appropriate.`
      : "You are a helpful AI assistant. Please answer questions to the best of your ability.";

    // Get the Gemini model (Free Tier)
    // Using gemini-2.0-flash-exp which is the latest experimental model in free tier
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    // Combine system message with conversation history
    const conversationHistory = messages
      .map((msg: { role: string; content: string }) => {
        const role = msg.role === "user" ? "user" : "model";
        return `${role}: ${msg.content}`;
      })
      .join("\n\n");

    const prompt = `${systemMessage}\n\n${conversationHistory}\n\nmodel:`;

    // Generate streaming response
    const result = await model.generateContentStream(prompt);

    // Create a ReadableStream from the Gemini stream
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          console.error("Stream error:", error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error in chat route:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to process chat request",
        details: error instanceof Error ? error.message : String(error),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
