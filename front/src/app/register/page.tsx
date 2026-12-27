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

export default function RegisterPage() {
  const router = useRouter();
  const { login: authLogin } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/users`,
        {
          userPhone: phone,
          userName: name,
          userEmail: email,
          userTypeUser: role,
          userPassword: password,
        },
        { withCredentials: true }
      );

      if (response.data) {
        // Auto-login después de registro
        const loginRes = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/login`,
          { accessUserPhone: phone, accessUserPassword: password, accessUserRole: role },
          { withCredentials: true }
        );
        if (loginRes.data.login && loginRes.data.token && loginRes.data.user) {
          authLogin(loginRes.data.token, {
            phone: loginRes.data.user.phone,
            name: loginRes.data.user.name,
            role: loginRes.data.user.role,
          });
          router.push(
            loginRes.data.user.role === 'admin'
              ? '/dashboard/admin'
              : loginRes.data.user.role === 'barber'
              ? '/dashboard/barber'
              : '/dashboard/client'
          );
        } else {
          router.push('/login');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrar. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
            The Barber SaaS
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Crear cuenta
          </h1>
          <p className="text-gray-400 text-sm">
            Regístrate para acceder a la plataforma
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl shadow-blue-900/20 space-y-5">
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

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Juan Pérez"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">Teléfono</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="+54 9 11 1234-5678"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="juan@mail.com"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-gray-400 font-medium block">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className={`w-full py-3.5 rounded-xl font-bold text-lg transition shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed ${
              loading ? 'bg-gray-600' : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {loading ? 'Creando cuenta...' : 'Registrarse'}
          </button>

          {error && (
            <div className="p-3 rounded-lg bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        <p className="text-center text-sm text-gray-400">
          ¿Ya tienes cuenta?{' '}
          <a href="/login" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-medium">
            Inicia sesión
          </a>
        </p>
      </div>
    </main>
  );
}
