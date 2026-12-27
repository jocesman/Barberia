'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrador',
  barber: 'Barbero',
  user: 'Cliente',
};

const ROLE_COLORS: Record<string, string> = {
  admin: 'bg-purple-900/30 border-purple-500/30 text-purple-400',
  barber: 'bg-green-900/30 border-green-500/30 text-green-400',
  user: 'bg-blue-900/30 border-blue-500/30 text-blue-400',
};

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 sticky top-0 z-50">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-lg">
              T
            </span>
            <span className="font-bold text-xl tracking-tight">The Barber</span>
          </Link>
          <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded border ${ROLE_COLORS[user.role] || ROLE_COLORS.user}`}>
            {ROLE_LABELS[user.role] || user.role}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:block text-gray-400 text-sm">
            {user.name} • {user.phone}
          </div>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-xs px-4 py-2 rounded-xl font-medium transition shadow-lg shadow-red-600/20 flex items-center gap-1"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
