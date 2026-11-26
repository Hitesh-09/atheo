import { NextResponse } from 'next/server';
import { generateCoverLetterFromTemplate, GenerateOptions } from '@/lib/generator';

export async function POST(request: Request) {
  try {
    const body: GenerateOptions = await request.json();

    if (!body.company || !body.role) {
      return NextResponse.json(
        { error: 'Company and role are required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const prompt = `You are an expert career consultant and cover letter writer.
A user is applying for a job and needs their cover letter tailored to a specific job description (JD).
Crucially, you MUST maintain the exact professional tone, voice, and structure of this preset template:

Template Guidelines:
- Author: ${body.userProfile.fullName} (${body.userProfile.titleSuffix})
- Recipient: ${body.recipientName || 'Hiring Team'}, ${body.recipientTitle || 'Recruitment Lead'} at ${body.company}
- Style: Professional, approachable, confident, and specific.
- Must include:
  1. An enthusiastic introduction stating the role (${body.role}) at ${body.company} and how they learned of it.
  2. A body paragraph detailing technical/professional fitness for the role based on their profile: ${body.userProfile.skills.join(', ')}.
  3. Exactly 3 bullet points with quantifiable achievements matching keywords in the JD.
  4. A company alignment paragraph expressing passion for ${body.company}'s mission/product.
  5. A closing paragraph offering to meet at earliest convenience, contact info (${body.userProfile.phone}, ${body.userProfile.email}), and thanking them.

Job Title: ${body.role}
Company: ${body.company}
Job Description:
${body.jobDescription || 'Standard software engineering and modern technology responsibilities.'}

User Profile & Achievements:
${body.userProfile.experienceSummary}
Achievements:
${body.userProfile.keyAchievements.join('\n')}

Return ONLY valid JSON matching this structure:
{
  "introParagraph": "...",
  "bodyParagraph1": "...",
  "bulletPoints": ["...", "...", "..."],
  "bodyParagraph2": "...",
  "closingParagraph": "..."
}`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.7,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            const parsed = JSON.parse(text);
            const base = generateCoverLetterFromTemplate(body);
            return NextResponse.json({
              ...base,
              introParagraph: parsed.introParagraph || base.introParagraph,
              bodyParagraph1: parsed.bodyParagraph1 || base.bodyParagraph1,
              bulletPoints: parsed.bulletPoints || base.bulletPoints,
              bodyParagraph2: parsed.bodyParagraph2 || base.bodyParagraph2,
              closingParagraph: parsed.closingParagraph || base.closingParagraph,
            });
          }
        }
      } catch (aiErr) {
        console.warn('Gemini API call failed, falling back to local template generator', aiErr);
      }
    }

    // Default intelligent local template engine
    const result = generateCoverLetterFromTemplate(body);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
