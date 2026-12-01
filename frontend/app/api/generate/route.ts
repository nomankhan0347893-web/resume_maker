import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: NextRequest) {
  try {
    const { resumeData, jobAd, settings } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    const { model: modelName = 'gemini-1.5-flash', temperature = 0.4, tone = 'formal' } = settings || {};

    const prompt = `
You are an expert career coach and professional resume writer with 15 years of experience helping candidates pass Applicant Tracking Systems (ATS) and get interviews.

TASK:
Using the CANDIDATE DETAILS and the JOB ADVERTISEMENT below, return a rewritten resume and cover letter that is honestly based on the candidate's real background but reworded to match the job. 
Reuse the job ad's important keywords and skills wherever the candidate genuinely has that experience.

1. Rewrite the professional summary to be tailored to this exact job.
2. Order and filter skills by relevance to the job ad.
3. For each past job/experience, rewrite the bullet points starting with a strong action verb, stating the tool, stating the result, and echoing the job ad's keywords.
4. Write a one-page cover letter that connects the candidate details to the job ad. Mention the company/role by name, reference 2-3 real concrete achievements from the candidate's background.

TONE:
Write in a ${tone} tone throughout.

CANDIDATE DETAILS:
${JSON.stringify(resumeData, null, 2)}

JOB ADVERTISEMENT:
${jobAd}
    `;

    const model = genAI.getGenerativeModel({
      model: modelName === 'phi3:mini' || modelName === 'mistral-large-latest' || modelName.includes('1.5') ? 'gemini-flash-latest' : modelName,
      generationConfig: {
        temperature: temperature,
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            resume: {
              type: SchemaType.OBJECT,
              properties: {
                name: { type: SchemaType.STRING },
                contact: { type: SchemaType.STRING },
                summary: { type: SchemaType.STRING },
                skills: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                languages: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                hobbies: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                experience: {
                  type: SchemaType.ARRAY,
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      id: { type: SchemaType.STRING },
                      title: { type: SchemaType.STRING },
                      company: { type: SchemaType.STRING },
                      location: { type: SchemaType.STRING },
                      startDate: { type: SchemaType.STRING },
                      endDate: { type: SchemaType.STRING },
                      points: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                    },
                    required: ["id", "title", "company", "location", "startDate", "endDate", "points"]
                  }
                },
                education: {
                  type: SchemaType.ARRAY,
                  items: {
                    type: SchemaType.OBJECT,
                    properties: {
                      id: { type: SchemaType.STRING },
                      degree: { type: SchemaType.STRING },
                      school: { type: SchemaType.STRING },
                      year: { type: SchemaType.STRING },
                    },
                    required: ["id", "degree", "school", "year"]
                  }
                },
                photoBase64: { type: SchemaType.STRING, nullable: true }
              },
              required: ["name", "contact", "summary", "skills", "experience", "education", "languages", "hobbies"]
            },
            coverLetter: {
              type: SchemaType.OBJECT,
              properties: {
                recipientName: { type: SchemaType.STRING },
                recipientTitle: { type: SchemaType.STRING },
                companyName: { type: SchemaType.STRING },
                date: { type: SchemaType.STRING },
                greeting: { type: SchemaType.STRING },
                bodyParagraphs: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
                signOff: { type: SchemaType.STRING }
              },
              required: ["recipientName", "recipientTitle", "companyName", "date", "greeting", "bodyParagraphs", "signOff"]
            }
          },
          required: ["resume", "coverLetter"]
        }
      }
    });

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const data = JSON.parse(responseText);

    // Persist the photoBase64 if not returned properly
    if (resumeData.photoBase64 && !data.resume.photoBase64) {
      data.resume.photoBase64 = resumeData.photoBase64;
    }

    return NextResponse.json(data);
    
  } catch (error: any) {
    console.error('Error in generate route:', error);
    return NextResponse.json({ error: error.message || 'Something went wrong' }, { status: 500 });
  }
}
