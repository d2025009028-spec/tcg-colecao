// página da coleção (read): /colecao
// é privada, o middleware.ts manda pro login quem não tá logado
import Link from 'next/link';
import '@/app/styles/colecao.css';
import { listarMinhaColecao } from '@/app/libs/cartas';
import { urlDaImagem } from '@/app/libs/tcgdex';
import RemoverButton from '@/app/ui/remover-btn';

// 150.9 -> "R$ 150,90"
function formatarPreco(valor: number) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

export default async function ColecaoPage() {
    const cartas = await listarMinhaColecao();

    // resumo do topo
    let totalCartas = 0;
    let totalInvestido = 0;
    for (const carta of cartas) {
        totalCartas = totalCartas + carta.quantidade;
        totalInvestido = totalInvestido + carta.quantidade * carta.precoPago;
    }

    return (
        <main className="pagina">
            <div className="topo">
                <h1>Minha coleção</h1>
                <Link href="/buscar" className="btn-primario">+ Adicionar carta</Link>
            </div>

            <div className="resumo">
                <div><span>Cartas diferentes</span><strong>{cartas.length}</strong></div>
                <div><span>Total de cartas</span><strong>{totalCartas}</strong></div>
                <div><span>Total investido</span><strong>{formatarPreco(totalInvestido)}</strong></div>
            </div>

            {cartas.length === 0 && (
                <p className="info">
                    Sua coleção tá vazia. <Link href="/buscar">Busca uma carta</Link> pra começar.
                </p>
            )}

            <section className="grade">
                {cartas.map((carta) => (
                    <article key={carta.id} className="carta-card">
                        <img src={urlDaImagem(carta.imagem, 'low')} alt={carta.nome} loading="lazy" />
                        <strong>{carta.nome}</strong>
                        <span className="detalhe">{carta.colecao} · {carta.numero}</span>
                        <span className="etiquetas">
                            <span className="etiqueta">{carta.raridade}</span>
                            {carta.foil && <span className="etiqueta foil">Foil</span>}
                        </span>
                        <ul className="ficha pequena">
                            <li><b>Qtd:</b> {carta.quantidade}</li>
                            <li><b>País:</b> {carta.pais}</li>
                            {/* mostra só a sigla do estado, ex: "NM" */}
                            <li><b>Estado:</b> {carta.estado.split(' - ')[0]}</li>
                            <li><b>Pago:</b> {formatarPreco(carta.precoPago)} /un.</li>
                        </ul>
                        <div className="acoes">
                            <Link href={`/colecao/${carta.id}/editar`} className="btn-secundario">Editar</Link>
                            <RemoverButton id={carta.id} nome={carta.nome} />
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}
