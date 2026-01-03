"use client";
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Phone, Mail, Calendar } from 'lucide-react';

export default function ContactList({ contacts, onDelete }: { contacts: any[], onDelete: (id: string) => void }) {
  return (
    <div className="space-y-4 max-h-140 overflow-y-scroll">
        <AnimatePresence mode='popLayout'>
            {contacts.map((c) => (
            <motion.div
                key={c._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -20 }}
                className="p-4 bg-white rounded-xl border border-neutral-100 shadow-sm flex justify-between items-center group hover:border-neutral-600 transition-colors"
            >
                <div className="space-y-1">
                    <h3 className="font-semibold text-neutral-800 text-lg">{c.name}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-500">
                        <span className="flex items-center gap-1">
                            <Mail size={14} /> 
                            {c.email}
                        </span>
                        <span className="flex items-center gap-1">
                            <Phone size={14} /> 
                            {c.phone}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar size={14} /> 
                            {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                    {c.message 
                        && <p className="text-sm text-neutral-400 italic mt-2">
                            "{c.message}"
                        </p>
                    }
                </div>

                <button 
                    onClick={() => onDelete(c._id)}
                    className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                >
                    <Trash2 size={20} />
                </button>
            </motion.div>
            ))}

        </AnimatePresence>
        {contacts.length === 0 && (
            <p className="text-center text-neutral-400 py-10">No contacts found.</p>
        )}
    </div>
  )
}
