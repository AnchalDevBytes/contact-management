import { Contact } from '@/app/models/contact';
import { connectDB } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params;

    const deletedContact = await Contact.findByIdAndDelete(id);
    if (!deletedContact) {
      return NextResponse.json(
        { error: 'Contact not found' }, 
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Contact Deleted' });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json(
      { error: 'Internal Server Error' }, 
      { status: 500 }
    );
  }

}
