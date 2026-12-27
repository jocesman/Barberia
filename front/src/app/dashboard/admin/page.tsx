'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface Shop {
  id: string;
  name: string;
  slug: string;
  ownerPhone: string;
  createdAt: string;
}

interface UserSummary {
  phone: string;
  name: string;
  role: string;
  shopName: string;
}

interface Stats {
  totalShops: number;
  totalUsers: number;
  totalAppointments: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  useEffect(() => {
    const loadData = async () => {
      try {
        const [sRes, uRes] = await Promise.all([
          axios.get(`${API_URL}/admin/stats`, { withCredentials: true }),
          axios.get(`${API_URL}/admin/shops`, { withCredentials: true }),
          axios.get(`${API_URL}/admin/users`, { withCredentials: true }),
        ]);
        setStats(sRes.data);
        setShops(uRes.data || []);
        setUsers(sRes.data || []);
      } catch {
        // Datos mock si el backend no está disponible
        setStats({
          totalShops: 3,
          totalUsers: 12,
          totalAppointments: 47,
          totalRevenue: 124500,
        });
        setShops([
          { id: '1', name: 'Barbería Central', slug: 'barberia-central', ownerPhone: '+5491112345678', createdAt: '2025-01-10' },
          { id: '2', name: 'Barbería Norte', slug: 'barberia-norte', ownerPhone: '+5491187654321', createdAt: '2025-03-02' },
          { id: '3', name: 'Barbería Sur', slug: 'barberia-sur', ownerPhone: '+54911555666777', createdAt: '2025-05-20' },
        ]);
        setUsers([
          { phone: '+5491112345678', name: 'Juan Pérez', role: 'admin', shopName: 'Barbería Central' },
          { phone: '+5491187654321', name: 'Carlos Gómez', role: 'barber', shopName: 'Barbería Central' },
          { phone: '+54911555666777', name: 'María López', role: 'user', shopName: 'Barbería Sur' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 sticky top-0 z-50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-xl flex items-center justify-center font-bold text-lg">
              A
            </div>
            <div>
              <h1 className="text-xl font-bold">Panel Administrador</h1>
              <p className="text-xs text-gray-400">{user.name} · Super Administrador</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/client" className="text-sm text-blue-400 hover:text-blue-300 underline underline-offset-2">
              Volver a cliente
            </Link>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-xs px-4 py-2 rounded-xl font-medium transition shadow-lg shadow-red-600/20"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Bienvenida */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-4">
          <h2 className="text-2xl font-bold mb-2">Bienvenido, {user.name}</h2>
          <p className="text-gray-400">
            Gestión global de la plataforma multi-tenant. Supervisa todas las sucursales, usuarios y citas desde aquí.
          </p>
        </div>

        {/* Estadísticas globales */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats ? (
            [
              { label: 'Sucursales totales', value: stats.totalShops, color: 'bg-blue-600' },
              { label: 'Usuarios registrados', value: stats.totalUsers, color: 'bg-green-600' },
              { label: 'Citas totales', value: stats.totalAppointments, color: 'bg-purple-600' },
              { label: 'Ingresos totales', value: `$${stats.totalRevenue.toLocaleString()}`, color: 'bg-amber-600' },
            ].map((card, i) => (
              <div key={i} className={`bg-gray-900 border border-gray-800 rounded-2xl p-5 ${card.color}`}>
                <p className="text-xs text-gray-300 uppercase tracking-wider font-semibold">{card.label}</p>
                <p className="text-3xl font-extrabold mt-2 text-white">{card.value}</p>
              </div>
            ))
          ) : (
            <div className="col-span-4 p-8 text-center text-gray-400">Cargando estadísticas...</div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sucursales */}
          <section className="bg-gray-900 border border-gray-800 rounded-2xl p-5 lg:col-span-1">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Sucursales registradas</h3>
              <Link href="/register-shop" className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-medium transition">
                + Nueva sucursal
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Nombre</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Slug</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Dueño</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Creada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {shops.map((shop) => (
                    <tr key={shop.id} className="hover:bg-gray-850/50 transition">
                      <td className="py-3 text-gray-200 font-medium">{shop.name}</td>
                      <td className="py-3 text-gray-400">/{shop.slug}</td>
                      <td className="py-3 text-gray-400">{shop.ownerPhone}</td>
                      <td className="py-3 text-gray-400 text-xs">{shop.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Usuarios */}
          <section className="bg-gray-900 border border-gray-800 rounded-2xl p-5 lg:col-span-1">
            <h3 className="text-lg font-bold mb-4">Usuarios del sistema</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Nombre</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Teléfono</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Rol</th>
                    <th className="pb-2 text-gray-400 font-medium uppercase text-xs">Sucursal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {users.map((u) => (
                    <tr key={u.phone} className="hover:bg-gray-850/50 transition">
                      <td className="py-3 text-gray-200 font-medium">{u.name}</td>
                      <td className="py-3 text-gray-400 text-xs">{u.phone}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          u.role === 'admin' ? 'bg-purple-900/30 text-purple-400 border border-purple-500/30' :
                          u.role === 'barber' ? 'bg-green-900/30 text-green-400 border border-green-500/30' :
                          'bg-blue-900/30 text-blue-400 border border-blue-500/30'
                        }`}>
                          {u.role === 'admin' ? 'Administrador' : u.role === 'barber' ? 'Barbero' : 'Cliente'}
                        </span>
                      </td>
                      <td className="py-3 text-gray-400">{u.shopName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Acciones rápidas admin */}
        <section className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4">Acciones rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/dashboard/admin/shops" className="p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl flex items-center gap-3 transition">
              <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">🏪</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Gestionar sucursales</p>
                <p className="text-sm text-gray-200">Ver y editar todas las barberías</p>
              </div>
            </Link>
            <Link href="/dashboard/admin/users" className="p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl flex items-center gap-3 transition">
              <span className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">👥</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Gestionar usuarios</p>
                <p className="text-sm text-gray-200">Asignar roles y sucursales</p>
              </div>
            </Link>
            <Link href="/dashboard/admin/reports" className="p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl flex items-center gap-3 transition">
              <span className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">📊</span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Reportes globales</p>
                <p className="text-sm text-gray-200">Ingresos, citas y ocupación</p>
              </div>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
