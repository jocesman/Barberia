import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Barber SaaS',
  description: 'Plataforma multi-tenant de reservas para barberías',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gray-950 text-white min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
