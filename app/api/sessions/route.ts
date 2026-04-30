import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ ok:true, message:'Session endpoint placeholder for start/stop/status.' }); }
