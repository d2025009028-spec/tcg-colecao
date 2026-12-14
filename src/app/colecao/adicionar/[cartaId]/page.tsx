// página de adicionar carta (create): /colecao/adicionar/swsh3-136?nome=furret
// [cartaId] na pasta = parte da URL que muda
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/app/styles/colecao.css';
import { buscarCartaPorId, urlDaImagem } from '@/app/libs/tcgdex';
import CartaForm from '@/app/ui/carta-form';

interface Props {
    params: Promise<{ cartaId: string }>;
    searchParams: Promise<{ nome?: string }>;
}

export default async function AdicionarCartaPage({ params, searchParams }: Props) {
    const { cartaId } = await params;
    const { nome } = await searchParams;

    const carta = await buscarCartaPorId(decodeURIComponent(cartaId));
    if (!carta) {
        notFound();
    }

    // o que a pessoa tinha buscado antes, pro "voltar"
    let busca = '';
    if (nome) {
        busca = nome;
    }

    // a API diz se existe versão holo ou reverse
    let foilDisponivel = false;
    if (carta.variants?.holo || carta.variants?.reverse) {
        foilDisponivel = true;
    }

    return (
        <main className="pagina">
            <Link href={`/buscar?nome=${encodeURIComponent(busca)}`} className="voltar">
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

                    <CartaForm cartaId={carta.id} busca={busca} foilDisponivel={foilDisponivel} />
                </div>
            </section>
        </main>
    );
}
