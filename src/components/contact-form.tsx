"use client";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, ContactFormData } from '@/lib/validations';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Contact } from '@/app/Interfaces';

export default function ContactForm({ onAdd }: { onAdd: (data: Contact) => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { 
    register, 
    handleSubmit, 
    reset, 
    formState: { errors, isValid, isDirty } 
} = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
        setIsSubmitting(true);
        const res = await fetch('/api/contacts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const newContact = await res.json();
        onAdd(newContact);
        
        setShowSuccess(true);
        reset();
        
        setTimeout(() => setShowSuccess(false), 3000);
    
    } catch (error) {
        if(error instanceof Error) {
            console.log(error.message || "Failed to create contact. Please try again.");
        }
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)} 
      className="space-y-4 p-6 bg-white rounded-2xl shadow-sm border border-neutral-100"
    >
        <h2 className="text-xl font-bold text-neutral-800 mb-4">Add New Contact</h2>
      
        <div>
            <input 
                {...register('name')} 
                placeholder="Full Name" 
                className="w-full p-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-neutral-400 outline-none transition text-neutral-800" 
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
            <input 
                {...register('email')} 
                placeholder="Email Address" 
                className="w-full p-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-neutral-400 outline-none transition text-neutral-800"  
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
            <input 
                {...register('phone')} 
                placeholder="Phone Number" 
                className="w-full p-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-neutral-400 outline-none transition text-neutral-800" 
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <textarea 
            {...register('message')} 
            placeholder="Message (Optional)" 
            className="w-full p-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-neutral-400 outline-none transition text-neutral-800" 
        />

        <AnimatePresence>
          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-2 text-green-600 bg-green-50 p-2 rounded-lg text-sm font-medium"
            >
              <CheckCircle2 size={16} /> Contact saved successfully!
            </motion.div>
          )}
        </AnimatePresence>

        <button
            disabled={!isValid || isSubmitting}
            className="w-full bg-neutral-900 hover:bg-black text-white font-semibold py-3.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
            {isSubmitting ? (
                <>
                <Loader2 className="animate-spin" size={18} />
                Saving...
                </>
            ) : (
                'Save Contact'
            )}
        </button>
    </motion.form>
  );
}
