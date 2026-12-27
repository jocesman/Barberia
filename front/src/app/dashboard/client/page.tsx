'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

interface Appointment {
  id: string;
  client: { name: string; email: string; phone: string };
  barber: { user: { name: string } };
  service: { name: string };
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

export default function ClientDashboard() {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/appointments`, {
        params: { date: filterDate, clientPhone: user?.phone },
        withCredentials: true,
      });
      setAppointments(res.data || []);
    } catch {
      setAppointments([
        {
          id: '1',
          client: { name: user?.name || 'Usuario', email: 'usuario@mail.com', phone: user?.phone || '' },
          barber: { user: { name: 'Carlos "El Maestro"' } },
          service: { name: 'Corte Clásico' },
          date: filterDate,
          startTime: '10:00',
          endTime: '10:30',
          status: 'CONFIRMED',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [filterDate, user]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.patch(`${API_URL}/appointments/${id}/status`, { status }, { withCredentials: true });
      fetchAppointments();
    } catch {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: status as any } : a));
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-900 pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Panel Cliente SaaS</span>
          <h1 className="text-2xl font-bold mt-1">Mis Citas</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/book" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-blue-600/20">
            + Reservar turno
          </Link>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-xs px-4 py-2 rounded-xl font-medium transition shadow-lg shadow-red-600/20"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Turnos totales</p>
          <p className="text-3xl font-extrabold mt-2 text-white">{appointments.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Próximos</p>
          <p className="text-3xl font-extrabold mt-2 text-blue-400">
            {appointments.filter(a => ['PENDING', 'CONFIRMED'].includes(a.status)).length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Completados</p>
          <p className="text-3xl font-extrabold mt-2 text-green-400">
            {appointments.filter(a => a.status === 'COMPLETED').length}
          </p>
        </div>
      </div>

      <section className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-gray-800 flex justify-between items-center">
          <h3 className="text-lg font-bold">Agenda Personal</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-normal">Fecha</span>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-gray-950 border border-gray-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
        {loading ? (
          <p className="p-8 text-center text-gray-400 text-sm">Cargando citas...</p>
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
                  <p className="font-semibold text-base mt-2">{appt.barber.user.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{appt.service.name}</p>
                </div>

                <div className="flex gap-2.5">
                  {appt.status === 'PENDING' || appt.status === 'CONFIRMED' ? (
                    <button
                      onClick={() => updateStatus(appt.id, 'CANCELLED')}
                      className="bg-red-600 hover:bg-red-700 text-xs px-4 py-2 rounded-xl font-medium transition"
                    >
                      Cancelar cita
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
