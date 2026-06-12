import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import { getAdminFromRequest } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const services = await Service.find({});
    return NextResponse.json(services);
  } catch (error) {
    console.error('GET services error:', error);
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

    const { title, description, category, imageUrl, startingPrice, features } = await req.json();

    if (!title || !description || !category || !imageUrl || !startingPrice) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newService = new Service({
      title,
      description,
      category,
      imageUrl,
      startingPrice: Number(startingPrice),
      features: Array.isArray(features) ? features : [],
    });

    await newService.save();
    return NextResponse.json({ success: true, service: newService }, { status: 201 });
  } catch (error) {
    console.error('POST service error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
