'use client';
// formulário da carta, o mesmo serve pra adicionar e pra editar
// adicionar: recebe cartaId (id da carta na API)
// editar: recebe a carta já salva

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { CartaSchema } from '@/app/libs/schemas';
import { adicionarCarta, atualizarCarta } from '@/app/libs/cartas';
import { ESTADOS, PAISES } from '@/app/libs/opcoes-carta';
import { CartaColecao, Resposta } from '@/app/libs/tipos';

interface Props {
    cartaId?: string;
    carta?: CartaColecao;
    busca?: string;           // o que a pessoa tinha buscado, pra voltar pra mesma busca
    foilDisponivel?: boolean;
}

export default function CartaForm({ cartaId, carta, busca, foilDisponivel }: Props) {
    const router = useRouter();

    // se veio carta é editar, então os campos já começam preenchidos
    const [quantidade, setQuantidade] = useState(carta?.quantidade ?? 1);
    const [pais, setPais] = useState(carta?.pais ?? '');
    const [precoPago, setPrecoPago] = useState(carta ? String(carta.precoPago) : '');
    const [estado, setEstado] = useState(carta?.estado ?? '');
    const [foil, setFoil] = useState(carta?.foil ?? false);
    const [enviando, setEnviando] = useState(false);

    async function handleSubmit(e: React.SyntheticEvent) {
        e.preventDefault();

        if (precoPago === '') {
            toast.error('Informe o preço pago (coloca 0 se ganhou a carta)');
            return;
        }

        const dados = {
            quantidade,
            pais,
            precoPago: Number(precoPago),
            foil,
            estado,
        };

        // valida aqui no navegador primeiro
        const result = CartaSchema.safeParse(dados);
        if (!result.success) {
            toast.error(result.error.issues[0].message);
            return;
        }

        setEnviando(true);

        // chama a função do servidor (cartas.ts)
        let resposta: Resposta = {};
        if (carta) {
            resposta = await atualizarCarta(carta.id, dados);
        } else if (cartaId) {
            resposta = await adicionarCarta(cartaId, dados);
        }

        setEnviando(false);

        if (resposta.error) {
            toast.error(resposta.error);
            return;
        }

        toast.success(carta ? 'Carta atualizada!' : 'Carta adicionada à coleção!');
        router.push('/colecao');
        router.refresh();
    }

    // pra onde o botão cancelar leva
    let linkCancelar = '/colecao';
    if (!carta) {
        linkCancelar = `/buscar?nome=${encodeURIComponent(busca ?? '')}`;
    }

    return (
        <form className="carta-form" onSubmit={handleSubmit} noValidate>
            <label>
                Quantidade
                <input
                    type="number"
                    min={1}
                    max={999}
                    value={quantidade}
                    onChange={(e) => setQuantidade(Number(e.target.value))}
                />
            </label>

            <label>
                País / idioma da carta
                <select value={pais} onChange={(e) => setPais(e.target.value)}>
                    <option value="" disabled>Escolha...</option>
                    {PAISES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>
            </label>

            <label>
                Preço pago por unidade (R$)
                <input
                    type="number"
                    min={0}
                    step={0.01}
                    placeholder="Ex: 12.50"
                    value={precoPago}
                    onChange={(e) => setPrecoPago(e.target.value)}
                />
            </label>

            <label>
                Estado de conservação
                <select value={estado} onChange={(e) => setEstado(e.target.value)}>
                    <option value="" disabled>Escolha...</option>
                    {ESTADOS.map((est) => (
                        <option key={est} value={est}>{est}</option>
                    ))}
                </select>
            </label>

            <label className="carta-form-check">
                <input type="checkbox" checked={foil} onChange={(e) => setFoil(e.target.checked)} />
                É foil (holo / reverse holo)
            </label>
            {foilDisponivel === false && (
                <small className="aviso">Segundo a API, essa carta não tem versão foil.</small>
            )}

            <div className="carta-form-acoes">
                <Link href={linkCancelar} className="btn-secundario">Cancelar</Link>
                <button type="submit" className="btn-primario" disabled={enviando}>
                    {enviando ? 'Salvando...' : 'Salvar'}
                </button>
            </div>
        </form>
    );
}
