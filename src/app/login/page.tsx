import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión | VetCare",
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-emerald-100 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-semibold text-emerald-700">
            VetCare
          </Link>
          <h1 className="mt-2 text-xl font-bold">Iniciar sesión</h1>
          <p className="mt-1 text-sm text-gray-600">
            Ingresa con tu cuenta del personal de la clínica.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
