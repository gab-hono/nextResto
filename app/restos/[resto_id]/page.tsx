import { getRestoById } from "@/lib/data/restos";
import Link from "next/link";

type Props = { params: Promise<{ resto_id: string }> };

export default async function detailResto({ params }: Props) {
    const { resto_id } = await params;
    const resto = getRestoById(parseInt(resto_id, 10));

    if (resto === undefined) {
        return (
            <main className="min-h-screen bg-amber-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-4xl mb-4">🍽</p>
                    <h1 className="text-2xl font-bold text-stone-800 mb-2">Resto introuvable</h1>
                    <Link href="/restos" className="text-amber-600 hover:text-amber-800 text-sm font-semibold">
                        ← Retour à la liste
                    </Link>
                </div>
            </main>
        );
    }

    // Calcul de la note moyenne
    const notes = resto.avis.map((avis) => avis.note);
    const average = Math.round(
        (notes.reduce((total, note) => total + note, 0) / notes.length) * 10
    ) / 10;

    // Étoiles visuelles
    const stars = (note: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={i < note ? "text-amber-400" : "text-stone-200"}>★</span>
        ));
    };

    return (
        <main className="min-h-screen bg-amber-50 px-6 py-12">
            <div className="max-w-2xl mx-auto">

                {/* Retour */}
                <Link href="/restos" className="text-sm text-amber-600 hover:text-amber-800 font-semibold mb-8 inline-block">
                    ← Retour à la liste
                </Link>

                {/* Header */}
                <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm mb-6">
                    <h1 className="text-3xl font-bold text-stone-800 mb-2">{resto.titre}</h1>
                    <p className="text-stone-400 text-sm mb-4">📍 {resto.adresse}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {resto.tags.map((tag) => (
                            <span
                                key={tag}
                                className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Description */}
                    <p className="text-stone-600 leading-relaxed mb-6">{resto.description}</p>

                    {/* Note moyenne */}
                    <div className="flex items-center gap-3 border-t border-stone-100 pt-6">
                        <span className="text-3xl font-bold text-amber-500">{average}</span>
                        <div>
                            <div className="text-xl">{stars(Math.round(average))}</div>
                            <p className="text-xs text-stone-400">{resto.avis.length} avis</p>
                        </div>
                        {/* Bouton laisser un avis */}
                        <Link
                            href={`/restos/${resto_id}/avis`}
                            className="ml-auto bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
                        >
                            + Laisser un avis
                        </Link>
                    </div>
                </div>

                {/* Avis */}
                <section>
                    <h2 className="text-lg font-bold text-stone-700 mb-4">Les avis</h2>
                    <ul className="flex flex-col gap-3">
                        {resto.avis.map((avis, index) => (
                            <li key={index} className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-stone-800 text-sm">{avis.username}</span>
                                    <div className="text-base">{stars(avis.note)}</div>
                                </div>
                                <p className="text-stone-500 text-sm leading-relaxed">{avis.message}</p>
                            </li>
                        ))}
                    </ul>
                </section>

            </div>
        </main>
    );
}