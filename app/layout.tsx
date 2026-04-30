import './globals.css';
import Nav from '@/components/Nav';
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang='en'><body className='max-w-6xl mx-auto p-6 space-y-6'><header className='flex justify-between items-center'><h1 className='text-2xl font-semibold'>Betworth</h1><Nav /></header>{children}</body></html>; }
