'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardRouter() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mientras se resuelve la autenticación, no renderizar nada
  if (!mounted || isLoading) {
    return null;
  }

  // Si no está autenticado, redirigir al login
  if (!isAuthenticated || !user) {
    router.replace('/login');
    return null;
  }

  // Redirigir según el rol
  if (user.role === 'admin') {
    router.replace('/dashboard/admin');
    return null;
  }

  if (user.role === 'barber') {
    router.replace('/dashboard/barber');
    return null;
  }

  // cliente (user) por defecto
  router.replace('/dashboard/client');
  return null;
}
