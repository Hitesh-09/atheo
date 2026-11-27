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
Write a tailored, one-page cover letter for ${body.userProfile.fullName || 'the candidate'} (${body.userProfile.titleSuffix || 'Software Engineer'}) applying for ${body.role} at ${body.company}.

You MUST strictly follow these exact guidelines:
1. Keep it a concise 3-to-4 paragraph one-page letter that highlights fitness for the advertised role.
2. Opening paragraph (introParagraph): Start with how the candidate found out about the career opening (e.g., ${body.company}'s careers page) and why they are specifically interested in the ${body.role} position at ${body.company}. Use the exact company name and role title.
3. Tone: Use clear, readable words — professional and approachable, not overly formal.
4. Body paragraph 1 (bodyParagraph1): Provide specific examples of why the candidate is the right person for the ${body.role} role, directly addressing the responsibilities and requirements in the Job Description below.
5. Bullet points (bulletPoints): Provide exactly 3 bullet points that include numbers/metrics showcasing achievements and showing what the candidate can bring to ${body.company} (not just describing past jobs). Use the candidate's real skills (${body.userProfile.skills.join(', ') || 'full-stack engineering'}) and achievements (${body.userProfile.keyAchievements.join('; ') || 'scalable systems'}).
6. Body paragraph 2 (bodyParagraph2): Express genuine passion and excitement to be part of ${body.company} and the team, tied to their mission/responsibilities in the JD.
7. Closing paragraph (closingParagraph): Provide contact information (${body.userProfile.phone || ''}, ${body.userProfile.email || ''}) and how they prefer to be reached, offer to meet at the reader's earliest convenience, thank them for their time and attention, and state that they look forward to hearing from them soon.

Job Title: ${body.role}
Company: ${body.company}
Job Description:
${body.jobDescription || 'Standard software engineering responsibilities.'}

Candidate Summary:
${body.userProfile.experienceSummary || 'Experienced Software Engineer.'}

Return ONLY valid JSON matching this exact structure:
{
  "introParagraph": "...",
  "bodyParagraph1": "...",
  "bulletPoints": ["...", "...", "..."],
  "bodyParagraph2": "...",
  "closingParagraph": "..."
}`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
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
