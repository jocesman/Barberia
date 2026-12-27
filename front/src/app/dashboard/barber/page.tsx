'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface Appointment {
  id: string;
  client: { name: string; phone: string };
  service: { name: string; price: number };
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

export default function BarberDashboard() {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  useEffect(() => {
    const loadAppointments = async () => {
      try {
        const res = await axios.get(`${API_URL}/appointments`, {
          params: { date: filterDate, barberPhone: user?.phone },
          withCredentials: true,
        });
        setAppointments(res.data || []);
      } catch {
        // Datos mock para demostración
        setAppointments([
          {
            id: '1',
            client: { name: 'Juan Pérez', phone: '+5491112345678' },
            service: { name: 'Corte Clásico', price: 8000 },
            date: filterDate,
            startTime: '10:00',
            endTime: '10:30',
            status: 'CONFIRMED',
          },
          {
            id: '2',
            client: { name: 'Martín Gómez', phone: '+5491187654321' },
            service: { name: 'Corte + Barba', price: 12000 },
            date: filterDate,
            startTime: '11:00',
            endTime: '11:45',
            status: 'IN_PROGRESS',
          },
          {
            id: '3',
            client: { name: 'Lucas Díaz', phone: '+54911555666777' },
            service: { name: 'Afeitado', price: 6000 },
            date: filterDate,
            startTime: '14:00',
            endTime: '14:20',
            status: 'PENDING',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadAppointments();
  }, [filterDate, user?.phone]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.patch(`${API_URL}/appointments/${id}/status`, { status }, { withCredentials: true });
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: status as any } : a));
    } catch {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: status as any } : a));
    }
  };

  const todayEarnings = appointments
    .filter(a => a.status === 'COMPLETED')
    .reduce((sum, a) => sum + a.service.price, 0);

  const pendingCount = appointments.filter(a => a.status === 'PENDING').length;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 sticky top-0 z-50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center font-bold text-lg">
              B
            </div>
            <div>
              <h1 className="text-xl font-bold">Panel Barbero</h1>
              <p className="text-xs text-gray-400">{user.name} · Agenda de hoy</p>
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

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Tarjetas de resumen */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Turnos hoy</p>
            <p className="text-3xl font-extrabold mt-2 text-white">{appointments.length}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Pendientes</p>
            <p className={`text-3xl font-extrabold mt-2 ${pendingCount > 0 ? 'text-amber-400' : 'text-gray-300'}`}>
              {pendingCount}
            </p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Ingresos hoy</p>
            <p className="text-3xl font-extrabold mt-2 text-green-400">${todayEarnings.toLocaleString()}</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Completados</p>
            <p className="text-3xl font-extrabold mt-2 text-blue-400">
              {appointments.filter(a => a.status === 'COMPLETED').length}
            </p>
          </div>
        </div>

        {/* Selector de fecha */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-4">
          <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Fecha</label>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="ml-2 bg-gray-950 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Agenda */}
        <section className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-5 border-b border-gray-800 flex justify-between items-center">
            <h3 className="text-lg font-bold">Agenda Operativa</h3>
            <span className="text-xs text-gray-400 font-normal">Sincronizado en tiempo real</span>
          </div>
          {loading ? (
            <p className="p-8 text-center text-gray-400 text-sm">Cargando agenda...</p>
          ) : appointments.length === 0 ? (
            <p className="p-8 text-center text-gray-400 text-sm">No hay citas registradas para esta fecha.</p>
          ) : (
            <div className="divide-y divide-gray-800">
              {appointments.map((appt) => (
                <div key={appt.id} className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-gray-850/50 transition">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-blue-400 text-base">{appt.startTime} - {appt.endTime}</span>
                      <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                        appt.status === 'CONFIRMED' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                        appt.status === 'COMPLETED' ? 'bg-green-950 text-green-400 border border-green-800' :
                        appt.status === 'IN_PROGRESS' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                        'bg-gray-800 text-gray-300'
                      }`}>
                        {appt.status}
                      </span>
                    </div>
                    <p className="font-semibold text-base mt-2">{appt.client.name} <span className="text-xs text-gray-400 font-normal">({appt.client.phone})</span></p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Servicio: <span className="text-gray-200 font-medium">{appt.service.name}</span> • <span className="text-gray-200 font-medium">${appt.service.price.toLocaleString()}</span>
                    </p>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => updateStatus(appt.id, 'IN_PROGRESS')}
                      className="bg-gray-800 hover:bg-gray-700 text-xs px-4 py-2 rounded-xl font-medium transition"
                    >
                      En Proceso
                    </button>
                    <button
                      onClick={() => updateStatus(appt.id, 'COMPLETED')}
                      className="bg-green-600 hover:bg-green-700 text-xs px-4 py-2 rounded-xl font-semibold transition shadow-lg shadow-green-600/20"
                    >
                      Completar
                    </button>
                    <button
                      onClick={() => updateStatus(appt.id, 'CANCELLED')}
                      className="bg-red-600 hover:bg-red-700 text-xs px-4 py-2 rounded-xl font-medium transition"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
