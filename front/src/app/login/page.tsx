'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

type Role = 'user' | 'barber' | 'admin';

const ROLE_LABELS: Record<Role, string> = {
  user: 'Cliente',
  barber: 'Barbero',
  admin: 'Administrador',
};

const ROLE_COLORS: Record<Role, string> = {
  user: 'bg-blue-900/30 border-blue-500/30',
  barber: 'bg-green-900/30 border-green-500/30',
  admin: 'bg-purple-900/30 border-purple-500/30',
};

interface LoginResponse {
  login: boolean;
  user?: {
    phone: string;
    name: string;
    role: Role;
  };
  token?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const { login: authLogin } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post<LoginResponse>(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/login`,
        {
          accessUserPhone: phone,
          accessUserPassword: password,
          accessUserRole: role,
        },
        { withCredentials: true }
      );

      if (response.data.login && response.data.token && response.data.user) {
        authLogin(response.data.token, {
          phone: response.data.user.phone,
          name: response.data.user.name,
          role: response.data.user.role,
        });

        // Redirigir según el rol (el dashboard/page.tsx también redirige si se va a /dashboard)
        if (response.data.user.role === 'admin') {
          router.push('/dashboard/admin');
        } else if (response.data.user.role === 'barber') {
          router.push('/dashboard/barber');
        } else {
          router.push('/dashboard/client');
        }
      } else {
        setError('Teléfono o contraseña incorrectos.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
            The Barber SaaS
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Iniciar Sesión
          </h1>
          <p className="text-gray-400 text-sm">
            Accede a tu cuenta según tu rol
          </p>
        </div>

        {/* Formulario de Login */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl shadow-blue-900/20 space-y-5">

          {/* Selector de Rol */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block mb-1">
              Tipo de usuario
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['user', 'barber', 'admin'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r as Role)}
                  type="button"
                  className={`p-3 rounded-xl border transition-all flex items-center gap-2 cursor-pointer text-sm font-medium ${
                    role === r
                      ? ROLE_COLORS[r as Role] + ' text-white border-blue-500/50'
                      : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px]">
                    {role === r ? '✓' : ''}
                  </span>
                  {ROLE_LABELS[r as Role]}
                </button>
              ))}
            </div>
          </div>

          {/* Teléfono */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">
              Teléfono
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="+54 9 11 1234-5678"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              autoComplete="tel"
            />
          </div>

          {/* Contraseña */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              autoComplete="current-password"
            />
          </div>

          {/* Botón de Iniciar Sesión */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className={`w-full py-3.5 rounded-xl font-bold text-lg transition shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed ${
              loading
                ? 'bg-gray-600'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {loading ? 'Iniciando sesión...' : 'Ingresar'}
          </button>

          {/* Error */}
          {error && (
            <div className="p-3 rounded-lg bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Enlaces adicionales */}
        <div className="space-y-4 text-center">
          <p className="text-sm text-gray-400">
            ¿No tienes cuenta?{' '}
            <a href="/register" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-medium">
              Regístrate aquí
            </a>
          </p>
          <p className="text-sm text-gray-400">
            ¿Olvidaste tu contraseña?{' '}
            <a href="/recuperar-acceso" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-medium">
              Restablecer contraseña
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
