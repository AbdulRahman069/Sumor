// src/app/(public)/layout.tsx  — note: file path adjusted for Next.js without parens in FS
// Actually placed at src/app/layout-public.tsx and imported
// This file: src/app/public-layout.tsx

import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import WhatsAppButton from '@/components/public/WhatsAppButton';
import CallbackPopup from '@/components/public/CallbackPopup';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
      <CallbackPopup />
    </>
  );
}
