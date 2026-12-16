// página de busca na API: /buscar?nome=pikachu&idioma=pt&pagina=2
// o formulário é GET, então o que a pessoa digita vai pra URL
import Link from 'next/link';
import { redirect } from 'next/navigation';
import '@/app/styles/colecao.css';
import { getUsuarioLogado } from '@/app/libs/session';
import { buscarCartas, urlDaImagem, CARTAS_POR_PAGINA, Idioma } from '@/app/libs/tcgdex';
import { CartaResumoAPI } from '@/app/libs/tipos';

interface Props {
    searchParams: Promise<{ nome?: string; idioma?: string; pagina?: string }>;
}

export default async function BuscarPage({ searchParams }: Props) {
    if (!(await getUsuarioLogado())) {
        redirect('/login');
    }

    const params = await searchParams;
    const termo = (params.nome ?? '').trim();
    // o que vem da URL pode ser qualquer coisa, então só aceita o esperado
    const idioma: Idioma = params.idioma === 'en' ? 'en' : 'pt';
    const pagina = Math.max(1, Math.floor(Number(params.pagina)) || 1);

    let cartas: CartaResumoAPI[] = [];
    let erro = '';

    // só busca se tiver pelo menos 2 letras
    if (termo.length >= 2) {
        try {
            cartas = await buscarCartas(termo, idioma, pagina);
        } catch {
            erro = 'Não deu pra consultar a API de cartas agora. Tenta de novo.';
        }
    }

    // monta o link mantendo a busca e o idioma
    function linkDaBusca(novaPagina: number, novoIdioma: Idioma = idioma) {
        return `/buscar?nome=${encodeURIComponent(termo)}&idioma=${novoIdioma}&pagina=${novaPagina}`;
    }

    const semResultado = termo.length >= 2 && !erro && cartas.length === 0;
    // se veio a página cheia, pode ter mais
    const temProxima = cartas.length === CARTAS_POR_PAGINA;

    return (
        <main className="pagina">
            <h1>Buscar cartas</h1>

            <form className="busca" method="GET" action="/buscar" key={idioma}>
                <input
                    type="search"
                    name="nome"
                    defaultValue={termo}
                    placeholder="Nome do Pokémon ou da carta (ex: Charizard)"
                    aria-label="Nome da carta"
                />
                <select name="idioma" defaultValue={idioma} aria-label="Idioma da busca">
                    <option value="pt">Português</option>
                    <option value="en">Inglês</option>
                </select>
                <button type="submit" className="btn-primario">Buscar</button>
            </form>

            {termo.length === 1 && <p className="info">Digite pelo menos 2 letras.</p>}
            {erro && <p className="info erro">{erro}</p>}
            {semResultado && <p className="info">Nenhuma carta encontrada para &quot;{termo}&quot; nesta página.</p>}
            {semResultado && idioma === 'pt' && pagina === 1 && (
                <p className="info">
                    Nem toda carta existe em português. <Link href={linkDaBusca(1, 'en')}>Tentar em inglês</Link>
                </p>
            )}
            {cartas.length > 0 && <p className="info">Clica numa carta pra adicionar.</p>}

            <section className="grade">
                {cartas.map((carta) => (
                    // manda a busca junto, pra conseguir voltar pra ela
                    <Link
                        key={carta.id}
                        href={`/colecao/adicionar/${carta.id}?nome=${encodeURIComponent(termo)}&idioma=${idioma}&pagina=${pagina}`}
                        className="carta-card"
                    >
                        <img src={urlDaImagem(carta.image, 'low')} alt={carta.name} loading="lazy" />
                        <strong>{carta.name}</strong>
                        <span className="detalhe">{carta.id}</span>
                    </Link>
                ))}
            </section>

            {(pagina > 1 || temProxima) && (
                <nav className="paginacao" aria-label="Páginas">
                    {pagina > 1 && <Link href={linkDaBusca(pagina - 1)} className="btn-secundario">Anterior</Link>}
                    <span>Página {pagina}</span>
                    {temProxima && <Link href={linkDaBusca(pagina + 1)} className="btn-secundario">Próxima</Link>}
                </nav>
            )}
        </main>
    );
}