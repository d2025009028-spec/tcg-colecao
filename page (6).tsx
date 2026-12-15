// página de editar carta (update): /colecao/<id>/editar
// usa o mesmo formulário do adicionar, só que já preenchido
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/app/styles/colecao.css';
import { buscarMinhaCarta } from '@/app/libs/cartas';
import { urlDaImagem } from '@/app/libs/tcgdex';
import CartaForm from '@/app/ui/carta-form';

interface Props {
    params: Promise<{ id: string }>;
}

export default async function EditarCartaPage({ params }: Props) {
    const { id } = await params;

    const carta = await buscarMinhaCarta(id);
    if (!carta) {
        // não existe ou é de outro usuário
        notFound();
    }

    return (
        <main className="pagina">
            <Link href="/colecao" className="voltar">← Voltar para a coleção</Link>
            <h1>Editar carta</h1>

            <section className="carta-detalhe">
                <img src={urlDaImagem(carta.imagem, 'high')} alt={carta.nome} className="carta-grande" />

                <div>
                    <h2>{carta.nome}</h2>
                    <ul className="ficha">
                        <li><b>Raridade:</b> {carta.raridade}</li>
                        <li><b>Coleção:</b> {carta.colecao}</li>
                        <li><b>Número:</b> {carta.numero}</li>
                    </ul>

                    <CartaForm carta={carta} />
                </div>
            </section>
        </main>
    );
}
