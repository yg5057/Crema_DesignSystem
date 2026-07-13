import type { Metadata } from 'next';
import '../style/globals.css';

export const metadata: Metadata = {
  title: 'Crema Design System',
  description: 'Crema 디자인 시스템',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='ko'>
      <body>{children}</body>
    </html>
  );
}
