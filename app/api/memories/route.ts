import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({ ok:true, message:'Memories endpoint placeholder wired for Supabase CRUD.' }); }
