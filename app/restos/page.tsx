import { listeRestos } from "@/lib/data/restos"
import Link from "next/link";

export default function Restos() {
    const restos = listeRestos();

    return (
        <main className="min-h-screen bg-amber-50 px-6 py-12">
            <div className="max-w-2xl mx-auto">

                {/* Header */}
                <div className="mb-10 text-center">
                    <p className="text-xs uppercase tracking-widest text-amber-600 font-semibold mb-2">
                        Découverte
                    </p>
                    <h1 className="text-4xl font-bold text-stone-800 leading-tight">
                        Nos Restos
                    </h1>
                    <div className="mt-3 w-16 h-0.5 bg-amber-400 mx-auto rounded-full" />
                </div>

                {/* Liste */}
                <ul className="flex flex-col gap-4">
                    {restos.map((resto) => (
                        <li
                            key={resto.id}
                            className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
                        >
                            <h2 className="text-xl font-bold text-stone-800 mb-1">
                                {resto.title}
                            </h2>
                            <p className="text-stone-500 text-sm leading-relaxed mb-4">
                                {resto.description}
                            </p>
                            <Link
                                href={`/restos/${resto.id}`}
                                className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-800 transition-colors"
                            >
                                Voir détails →
                            </Link>
                        </li>
                    ))}
                </ul>

            </div>
        </main>
    )
}