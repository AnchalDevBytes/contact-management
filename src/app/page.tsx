"use client";
import { useCallback, useEffect, useState } from 'react';
import ContactForm from '@/components/contact-form';
import ContactList from '@/components/contact-list';
import { Contact } from './Interfaces';

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [loading, setLoading] = useState(true);

  const fetchContacts = useCallback(async () => {
    try {
        setLoading(true);
        const res = await fetch('/api/contacts');
        const data = await res.json();
        setContacts(data);
    } catch (error) {
      if(error instanceof Error) {
        console.log(error.message || "Faild t load contacts. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  },[])

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);


  const sortedContacts = [...contacts].sort((a, b) => {
    const timeA = new Date(a.createdAt).getTime();
    const timeB = new Date(b.createdAt).getTime();
    return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
  });

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
      setContacts(contacts.filter(c => c._id !== id));

    } catch (error) {
      if(error instanceof Error) {
        console.log(error.message || "Failed to delete contact. Please try again.");
      }
    }
  };

  const handleAddContact = (newContact: Contact) => {
    setContacts(prev => [newContact, ...prev]);
  };

  return (
    <main className="min-h-screen bg-neutral-50 py-12 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-12 mb-4 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-extrabold text-neutral-900 tracking-tight">Connect.</h1>
            <p className="text-neutral-500">Manage your contacts efficiently.</p>
          </div>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            className="p-2 rounded-lg border border-neutral-400 bg-white text-neutral-500 text-sm outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        <div className="lg:col-span-4">
          <ContactForm onAdd={handleAddContact} />
        </div>

        <div className="lg:col-span-8">
          {loading ? (
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 w-full bg-neutral-200 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : (
            <ContactList contacts={sortedContacts} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </main>
  );
}
