import { GoogleGenAI } from "@google/genai";

export async function GET() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return Response.json(
                { error: "Gemini API key is missing." },
                { status: 500 }
            );
        }

        const ai = new GoogleGenAI({ apiKey });

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: "Reply with exactly: Gemini connection successful!",
        });

        return Response.json({
            message: response.text,
        });
        
    } catch (error) {
        console.error("Gemini API error:", error);

        return Response.json(
            { error: "Failed to communicate with Gemini." },
            { status: 500 }
        );
    }
}

