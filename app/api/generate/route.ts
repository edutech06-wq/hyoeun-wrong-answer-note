import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { subject, analysis, count } = await req.json();

    const systemPrompt = `당신은 중학교 ${subject} 과목 전문 문제 출제 교사입니다.
주어진 분석 결과를 바탕으로 유사한 문제와 빈칸 채우기 문제를 만들어주세요.
반드시 JSON 형식으로만 응답하세요.`;

    const userPrompt = `다음 분석 결과를 바탕으로 문제를 생성해주세요.

주제: ${analysis.topic}
관련 개념: ${analysis.concepts.join(', ')}
단원 요약: ${analysis.chapterSummary}

다음 JSON 형식으로 응답하세요:
{
  "similarProblems": [
    {
      "id": 1,
      "question": "문제 내용",
      "options": ["선지1", "선지2", "선지3", "선지4", "선지5"],
      "answer": "정답",
      "explanation": "해설 (2~3문장)"
    }
  ],
  "fillInBlanks": [
    {
      "id": 1,
      "sentence": "문장에서 빈칸(_____)이 있는 형태",
      "blanks": ["빈칸1"],
      "answer": ["정답1"]
    }
  ]
}

규칙:
- similarProblems: 정확히 ${count}개 생성. 업로드된 문제와 유사한 유형으로 만들기. 객관식(5지선다) 또는 주관식 혼합.
- fillInBlanks: 정확히 10개 생성. 단원의 핵심 개념을 빈칸으로 만드는 형식. "_____"로 빈칸 표시.
- 중학교 수준에 맞게 난이도 조절
- 한국어로 작성`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 4000,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('응답이 비어있습니다.');

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error('문제 생성 오류:', error);
    return NextResponse.json({ error: '문제 생성 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
