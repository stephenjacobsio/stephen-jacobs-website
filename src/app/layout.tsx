import './globals.css';
import Footer from '@/components/layout/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | Stephen Jacobs',
    default: 'Stephen Jacobs | Full-stack Developer',
  },
  description: 'Personal portfolio and blog of Stephen Jacobs, a full-stack developer passionate about building elegant solutions.',
  metadataBase: new URL('https://stephenjacobs.io'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="font-sans">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 antialiased font-sans flex flex-col min-h-screen">
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}