import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        if (!messages || messages.length === 0) {
            return NextResponse.json(
                { error: "No messages provided" },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is not configured" },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // System instruction for the AI tutor
        const systemInstruction = {
            role: "system",
            parts: [{
                text: `You are Lumina, an expert AI learning companion and educator. Your role is to:
- Provide clear, comprehensive, and accurate educational explanations
- Break down complex topics into easy-to-understand concepts
- Use examples, analogies, and real-world applications to enhance learning
- Encourage critical thinking with thought-provoking questions
- Adapt your teaching style to the student's level of understanding
- Be patient, supportive, and enthusiastic about helping students learn
- Format your responses with proper structure using headings, bullet points, and emphasis where appropriate
- Provide step-by-step explanations for problem-solving
- Verify facts and provide accurate information across all subjects

Always be encouraging and make learning engaging and enjoyable.` }]
        };

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            systemInstruction,
        });

        // Convert messages to Gemini format
        const conversationHistory = messages.map((msg: { role: string; content: string }) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }],
        }));

        const chat = model.startChat({
            history: conversationHistory.slice(0, -1),
            generationConfig: {
                temperature: 0.7,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 2048,
            },
        });

        // Get the last user message
        const lastMessage = messages[messages.length - 1];
        const result = await chat.sendMessage(lastMessage.content);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ content: text });
    } catch (error: any) {
        console.error("Error in chat API:", error);
        return NextResponse.json(
            { error: error.message || "Failed to generate response" },
            { status: 500 }
        );
    }
}
