import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_ROUTES = ['/login', '/recuperar-acceso', '/register', '/'];

const PROTECTED_PREFIXES = ['/dashboard', '/book'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rutas públicas: permitir siempre
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // Rutas protegidas: verificar token en cookies o localStorage no es accesible en middleware (server-side).
  // Usamos una cookie httpOnly si el backend la establece; si no, usamos el header de autorización.
  // Como el login guarda el token en localStorage (cliente), el middleware del lado del servidor
  // no puede leerlo. Por tanto, protegemos las rutas del dashboard mediante el client-side guard
  // en cada página, y aquí solo evitamos redirecciones infinitas y añadimos headers de seguridad.

  const token = request.cookies.get('auth_token')?.value;

  if (PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/book/:path*', '/login', '/recuperar-acceso', '/register'],
};
