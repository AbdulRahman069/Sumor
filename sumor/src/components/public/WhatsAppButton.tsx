'use client';
import { MessageCircle } from 'lucide-react';
export default function WhatsAppButton() {
  const url = `https://wa.me/914442000000?text=${encodeURIComponent("Hi! I'm interested in brand photography services from Sumor Photography, Chennai. Can we discuss a project?")}`;
  return (
    <a href={url} target="_blank" rel="noreferrer" className="whatsapp-btn" aria-label="Chat on WhatsApp">
      <MessageCircle size={24} fill="white" color="white" />
    </a>
  );
}
