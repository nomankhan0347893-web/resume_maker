import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const { messages, resumeData, settings } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    const { provider = 'gemini', model: modelName = 'gemini-1.5-flash', temperature = 0.4, tone = 'formal' } = settings || {};

    // Extract the latest user message
    const latestMessage = messages[messages.length - 1];

    // Build the prompt context
    const context = `
You are a highly experienced and professional Career Coach and Resume Writing Assistant.
The user is currently using a Resume Builder application. 
Here is their current resume data (in JSON format):
${JSON.stringify(resumeData, null, 2)}

Your tone should be ${tone === 'friendly' ? 'warm, encouraging, and friendly' : 'highly professional, objective, and formal'}.
Your goal is to help the user improve their resume, rewrite bullet points to be more impactful (using action verbs and metrics), write professional summaries, and answer any career-related questions they might have.

Keep your answers concise, professional, and directly actionable.
If they ask you to rewrite something, provide the rewritten text clearly.

User's message:
${latestMessage.content}
    `;

    // In a real app we would branch based on provider here, e.g.:
    // if (provider === 'mistral') return callMistral(...)
    // if (provider === 'ollama') return callOllama(...)
    
    // For now, we will fallback to Gemini as requested in the instructions
    const model = genAI.getGenerativeModel({ model: modelName === 'phi3:mini' || modelName === 'mistral-large-latest' || modelName.includes('1.5') ? 'gemini-flash-latest' : modelName });
    
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: context }] }],
      generationConfig: {
        temperature: temperature,
      }
    });
    
    const responseText = result.response.text();

    return NextResponse.json({ role: 'assistant', content: responseText });
    
  } catch (error: any) {
    console.error('Error in chat route:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}

