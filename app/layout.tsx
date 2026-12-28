import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Advocate AI India', description: 'A considered workspace for your legal practice.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
