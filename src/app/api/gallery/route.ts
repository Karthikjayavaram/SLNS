import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import GalleryItem from '@/models/GalleryItem';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const items = await GalleryItem.find({}).sort({ createdAt: -1 });
    return NextResponse.json(items);
  } catch (error) {
    console.error('GET gallery error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, imageUrl, category, beforeImageUrl } = await req.json();

    if (!imageUrl || !category) {
      return NextResponse.json({ error: 'Missing image URL or category' }, { status: 400 });
    }

    const newItem = new GalleryItem({
      title,
      imageUrl,
      category,
      beforeImageUrl,
    });

    await newItem.save();
    return NextResponse.json({ success: true, item: newItem }, { status: 201 });
  } catch (error) {
    console.error('POST gallery item error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
