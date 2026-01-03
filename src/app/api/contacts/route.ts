import { Contact } from '@/app/models/contact';
import { connectDB } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  await connectDB();
  const contacts = await Contact.find().sort({ createdAt: -1 });
  return NextResponse.json(contacts);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const contact = await Contact.create(body);
    return NextResponse.json(contact, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create contact' }, { status: 400 });
  }
}
