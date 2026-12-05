import { NextResponse, type NextRequest } from "next/server";
import { descifrar, NOMBRE_COOKIE } from "@/lib/session";

// Control rápido de acceso por ruta. La verificación definitiva se hace en
// el servidor (obtenerUsuarioActual), cerca de los datos.
const RUTAS_PROTEGIDAS = ["/dashboard"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sesion = await descifrar(request.cookies.get(NOMBRE_COOKIE)?.value);

  const esProtegida = RUTAS_PROTEGIDAS.some((ruta) => pathname.startsWith(ruta));
  if (esProtegida && !sesion) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/login" && sesion) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
