// página de adicionar carta (create): /colecao/adicionar/swsh3-136?nome=furret&idioma=pt&pagina=1
// [cartaId] na pasta = parte da URL que muda
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getUsuarioLogado } from '@/app/libs/session';
import '@/app/styles/colecao.css';
import { buscarCartaPorId, urlDaImagem } from '@/app/libs/tcgdex';
import CartaForm from '@/app/ui/carta-form';

interface Props {
    params: Promise<{ cartaId: string }>;
    searchParams: Promise<{ nome?: string; idioma?: string; pagina?: string }>;
}

export default async function AdicionarCartaPage({ params, searchParams }: Props) {
    if (!(await getUsuarioLogado())) {
        redirect('/login');
    }

    const { cartaId } = await params;
    const busca = await searchParams;
    const idioma = busca.idioma === 'en' ? 'en' : 'pt';
    const pagina = Math.max(1, Math.floor(Number(busca.pagina)) || 1);
    const nome = busca.nome ?? '';

    const carta = await buscarCartaPorId(decodeURIComponent(cartaId), idioma);
    if (!carta) {
        notFound();
    }

    // pra voltar pra mesma busca e página
    const linkDaBusca = `/buscar?nome=${encodeURIComponent(nome)}&idioma=${idioma}&pagina=${pagina}`;

    // a API diz se existe versão holo ou reverse
    let foilDisponivel = false;
    if (carta.variants?.holo || carta.variants?.reverse) {
        foilDisponivel = true;
    }

    return (
        <main className="pagina">
            <Link href={linkDaBusca} className="voltar">
                ← Voltar para a busca
            </Link>
            <h1>Adicionar à coleção</h1>

            <section className="carta-detalhe">
                <img src={urlDaImagem(carta.image, 'high')} alt={carta.name} className="carta-grande" />

                <div>
                    <h2>{carta.name}</h2>
                    <ul className="ficha">
                        <li><b>Raridade:</b> {carta.rarity ?? 'Sem raridade'}</li>
                        <li><b>Coleção:</b> {carta.set.name}</li>
                        <li><b>Número:</b> {carta.localId}/{carta.set.cardCount.official}</li>
                        <li><b>Tipo de carta:</b> {carta.category}</li>
                        {carta.illustrator && <li><b>Ilustrador:</b> {carta.illustrator}</li>}
                    </ul>

                    <CartaForm cartaId={carta.id} idioma={idioma} linkDaBusca={linkDaBusca} foilDisponivel={foilDisponivel} />
                </div>
            </section>
        </main>
    );
}