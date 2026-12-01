import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get('image') as File | null;

    if (!imageFile) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    // Convert file to base64
    const arrayBuffer = await imageFile.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString('base64');
    
    const mimeType = imageFile.type;

    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

    const prompt = `
You are an expert UI/UX analyst. I am providing you with an image of a resume template.
I have a system with 9 existing layout templates. I need you to select the ONE template that most closely matches the layout structure of this image, and extract the exact color palette used in the image so I can apply it to the template.

Here are the 9 templates you can choose from:
1. "DarkProfessional": Sleek, edge-to-edge dark mode design.
2. "BoldSidebar": A layout with a distinct, usually colored left sidebar.
3. "CorporateNavy": A traditional, clean layout, often with a dark navy sidebar or header.
4. "Minimal": Clean, minimalist, white background, no sidebars.
5. "ModernHeader": A prominent colored top header, often with a circular photo, and two columns below.
6. "ClassicSidebar": Traditional edge-to-edge sidebar with vertical timeline.
7. "ElegantGold": Dark backgrounds, gold accents, and a distinctive ribbon separator.
8. "CleanSplit": Bright, airy layout with a subtle vertical separator.
9. "LightBlueHeader": Friendly design with a light colored header and centered title.

Analyze the provided image and return ONLY a valid JSON object with the following structure (no markdown, no backticks, just raw JSON):
{
  "templateType": "One of the 9 template names exactly as written above",
  "colors": {
    "primary": "The main accent color in HEX (e.g., #3B82F6)",
    "secondary": "A complementary secondary color in HEX",
    "background": "The main background color in HEX (usually #FFFFFF or #111827)",
    "text": "The main text color in HEX",
    "primaryText": "The text color to be used on top of the primary color (usually #FFFFFF or #111827)"
  }
}
`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType
        }
      }
    ]);

    let responseText = result.response.text().trim();
    // Clean up potential markdown formatting
    if (responseText.startsWith('\`\`\`json')) {
      responseText = responseText.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
    } else if (responseText.startsWith('\`\`\`')) {
       responseText = responseText.replace(/\`\`\`/g, '').trim();
    }

    try {
      const parsedData = JSON.parse(responseText);
      return NextResponse.json(parsedData);
    } catch (e) {
      console.error("Failed to parse Gemini response:", responseText);
      return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
    }

  } catch (error: any) {
    console.error('Error analyzing template:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}
