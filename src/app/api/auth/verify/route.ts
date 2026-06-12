import { NextResponse } from 'next/server';
import { getAdminFromRequest } from '@/lib/auth';
import dbConnect from '@/lib/db';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const admin = getAdminFromRequest(req);
    
    if (!admin) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    
    return NextResponse.json({ authenticated: true, user: admin }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ authenticated: false, error: 'Auth check failed' }, { status: 500 });
  }
}
