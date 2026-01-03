import { Contact } from '@/app/models/contact';
import { connectDB } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  await Contact.findByIdAndDelete(params.id);
  return NextResponse.json({ message: 'Contact Deleted' });
}
