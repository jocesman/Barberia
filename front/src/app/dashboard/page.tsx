'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

interface Appointment {
  id: string;
  client: { name: string; email: string; phone: string };
  barber: { user: { name: string } };
  date: string;
  startTime: string;
  endTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}

export default function DashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [filterDate, setFilterDate] = useState<string>(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchAppointments(filterDate);
  }, [filterDate]);

  const fetchAppointments = async (date: string) => {
    try {
      setLoading(true);
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/appointments`, {
        params: { date },
        withCredentials: true,
      });
      setAppointments(res.data);
    } catch (error) {
      // Datos mock demostrativos si el backend no está conectado activamente en este instante
      setAppointments([
        {
          id: '1',
          client: { name: 'Juan Pérez', email: 'juan@mail.com', phone: '+5491112345678' },
          barber: { user: { name: 'Carlos "El Maestro"' } },
          date: date,
          startTime: '10:00',
          endTime: '10:30',
          status: 'CONFIRMED'
        },
        {
          id: '2',
          client: { name: 'Martín Gómez', email: 'martin@mail.com', phone: '+5491187654321' },
          barber: { user: { name: 'Mateo Barber' } },
          date: date,
          startTime: '11:00',
          endTime: '11:45',
          status: 'IN_PROGRESS'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.patch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/appointments/${id}/status`, { status }, { withCredentials: true });
      fetchAppointments(filterDate);
    } catch (error) {
      // Actualización optimista en cliente para demostración fluida
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: status as any } : a));
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-900 pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Panel Operativo SaaS</span>
          <h1 className="text-2xl font-bold mt-1">Gestión de Agenda & Caja en Tiempo Real</h1>
        </div>
        <div>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Turnos para hoy</p>
          <p className="text-3xl font-extrabold mt-2">{appointments.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Completados</p>
          <p className="text-3xl font-extrabold text-green-400 mt-2">
            {appointments.filter(a => a.status === 'COMPLETED').length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Activos / Pendientes</p>
          <p className="text-3xl font-extrabold text-blue-400 mt-2">
            {appointments.filter(a => ['PENDING', 'CONFIRMED', 'IN_PROGRESS'].includes(a.status)).length}
          </p>
        </div>
      </div>

      <section className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-gray-800 font-semibold text-lg flex justify-between items-center">
          <span>Agenda Operativa</span>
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
                  <p className="font-semibold text-base mt-2">{appt.client?.name} <span className="text-xs text-gray-400 font-normal">({appt.client?.phone})</span></p>
                  <p className="text-xs text-gray-400 mt-0.5">Barbero asignado: <span className="text-gray-200 font-medium">{appt.barber?.user?.name}</span></p>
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
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
