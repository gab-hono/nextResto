import { getRestoById } from "@/lib/data/restos";

type Props = {params: Promise<{resto_id: string}>};

export default async function detailResto({params}: Props) { 
    const {resto_id} = await params;  
    const resto = getRestoById(parseInt(resto_id, 10));
    if (resto === undefined) {
        return <div>Resto not found</div>
    }

    const tags = () => {
        return resto.tags.map((tag) => (
            <span key={tag}>{tag}</span>
        )
        )
    }
    return (
        <>
        <h1>{resto.titre}</h1>
        <div>Average rating</div>
        <p>{resto.adresse}</p>
        <div>{tags()}</div>
        </>
    )
}