import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export type Sesion = {
  usuarioId: number;
  expiraEn: Date;
};

const NOMBRE_COOKIE = "vetcare_sesion";
const DURACION_MS = 8 * 60 * 60 * 1000; // una jornada laboral: 8 horas

function clave() {
  const secreto = process.env.SESSION_SECRET;
  if (!secreto) {
    throw new Error("Falta la variable de entorno SESSION_SECRET");
  }
  return new TextEncoder().encode(secreto);
}

export async function cifrar(sesion: Sesion) {
  return new SignJWT({ usuarioId: sesion.usuarioId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(sesion.expiraEn)
    .sign(clave());
}

export async function descifrar(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, clave(), {
      algorithms: ["HS256"],
    });
    return typeof payload.usuarioId === "number"
      ? { usuarioId: payload.usuarioId }
      : null;
  } catch {
    return null; // token inválido o vencido
  }
}

export async function crearSesion(usuarioId: number) {
  const expiraEn = new Date(Date.now() + DURACION_MS);
  const token = await cifrar({ usuarioId, expiraEn });

  (await cookies()).set(NOMBRE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiraEn,
    path: "/",
  });
}

export async function obtenerSesion() {
  const token = (await cookies()).get(NOMBRE_COOKIE)?.value;
  return descifrar(token);
}

export async function eliminarSesion() {
  (await cookies()).delete(NOMBRE_COOKIE);
}

export { NOMBRE_COOKIE };
