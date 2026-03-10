import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center px-6">
      <main className="text-center max-w-lg">

        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-widest text-amber-600 font-semibold mb-3">
          Pratique Next.js
        </p>

        {/* Título */}
        <h1 className="text-4xl font-bold text-stone-800 leading-tight mb-4">
          Liste de Restos
        </h1>

        {/* Separador */}
        <div className="w-12 h-0.5 bg-amber-400 mx-auto rounded-full mb-6" />

        {/* Descripción */}
        <p className="text-stone-500 text-base leading-relaxed mb-10">
          Un petit site pour explorer Next.js à travers une liste de restaurants imaginaires.
        </p>

        {/* CTA */}
        <Link
          href="/restos"
          className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-8 py-3 rounded-full transition-colors duration-200 shadow-sm"
        >
          Voir la liste →
        </Link>

      </main>
    </div>
  );
}