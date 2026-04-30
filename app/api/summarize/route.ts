import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
export async function POST(req: NextRequest){
  const { text } = await req.json();
  const completion = await openai.chat.completions.create({ model: 'gpt-4.1-mini', messages:[{role:'system',content:'Summarize into JSON with summary,key_points,tags.'},{role:'user',content:text}] });
  return NextResponse.json({ result: completion.choices[0]?.message?.content });
}
