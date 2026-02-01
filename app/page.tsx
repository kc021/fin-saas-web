import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-950 text-white">
      <h1 className="text-6xl font-bold mb-4 text-emerald-400">FinSaaS 🚀</h1>
      <p className="text-xl mb-8 text-gray-300">O sistema financeiro do futuro.</p>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-3 bg-emerald-600 rounded-lg font-bold hover:bg-emerald-500 transition"
        >
          Entrar no Sistema
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 border border-emerald-600 rounded-lg font-bold hover:bg-emerald-900/20 transition"
        >
          Criar Conta
        </Link>
      </div>
    </main>
  );
}