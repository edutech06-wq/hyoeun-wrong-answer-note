import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get('image') as File;
    const subject = formData.get('subject') as string;

    if (!image) {
      return NextResponse.json({ error: '이미지가 없습니다.' }, { status: 400 });
    }

    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = image.type;

    const systemPrompt = `당신은 중학교 ${subject} 과목 전문 교사입니다.
학생이 업로드한 문제 사진을 분석하여 핵심 주제, 관련 개념, 단원 요약을 제공해주세요.
반드시 JSON 형식으로만 응답하세요.`;

    const userPrompt = `이 문제 사진을 분석하여 다음 JSON 형식으로 응답해주세요:
{
  "topic": "문제의 핵심 주제 (한 문장)",
  "concepts": ["관련 개념 1", "관련 개념 2", "관련 개념 3", "관련 개념 4", "관련 개념 5"],
  "summary": "문제에 대한 간단한 설명 (2~3문장)",
  "chapterSummary": "이 주제와 관련된 중학교 ${subject} 단원의 핵심 개념 요약 (5~7문장, 중요 개념들을 포함)"
}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64}` } },
            { type: 'text', text: userPrompt },
          ],
        },
      ],
      max_tokens: 1500,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('응답이 비어있습니다.');

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error('분석 오류:', error);
    return NextResponse.json({ error: '분석 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
