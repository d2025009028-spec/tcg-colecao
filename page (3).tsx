// página de busca na API: /buscar?nome=pikachu
// o formulário é GET, então o que a pessoa digita vai pra URL (?nome=...)
import Link from 'next/link';
import '@/app/styles/colecao.css';
import { buscarCartas, urlDaImagem } from '@/app/libs/tcgdex';
import { CartaResumoAPI } from '@/app/libs/tipos';

interface Props {
    searchParams: Promise<{ nome?: string }>;
}

export default async function BuscarPage({ searchParams }: Props) {
    const { nome } = await searchParams;

    let termo = '';
    if (nome) {
        termo = nome.trim();
    }

    let cartas: CartaResumoAPI[] = [];
    let erro = '';

    // só busca se tiver pelo menos 2 letras
    if (termo.length >= 2) {
        try {
            cartas = await buscarCartas(termo);
        } 
        catch (error) {
            erro = 'Não deu pra consultar a API de cartas agora. Tenta de novo.';
        }
    }

    return (
        <main className="pagina">
            <h1>Buscar cartas</h1>

            <form className="busca" method="GET" action="/buscar">
                <input
                    type="search"
                    name="nome"
                    defaultValue={termo}
                    placeholder="Nome do Pokémon ou da carta (ex: Charizard)"
                    aria-label="Nome da carta"
                />
                <button type="submit" className="btn-primario">Buscar</button>
            </form>

            {termo.length === 1 && <p className="info">Digite pelo menos 2 letras.</p>}
            {erro && <p className="info erro">{erro}</p>}
            {termo.length >= 2 && !erro && cartas.length === 0 && (<p className="info">Nenhuma carta encontrada para &quot;{termo}&quot;.</p>)}
            {cartas.length > 0 && (<p className="info">{cartas.length} resultado(s). Clica numa carta pra adicionar.</p>)}

            <section className="grade">
                {cartas.map((carta) => (
                    // manda o termo junto, pra conseguir voltar pra essa mesma busca
                    <Link
                        key={carta.id}
                        href={`/colecao/adicionar/${carta.id}?nome=${encodeURIComponent(termo)}`}
                        className="carta-card"
                    >
                        <img src={urlDaImagem(carta.image, 'low')} alt={carta.name} loading="lazy" />
                        <strong>{carta.name}</strong>
                        <span className="detalhe">{carta.id}</span>
                    </Link>
                ))}
            </section>
        </main>
    );
}
