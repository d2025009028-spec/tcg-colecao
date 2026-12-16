'use client';
// formulário da carta, o mesmo serve pra adicionar e pra editar
// adicionar: recebe cartaId (id da carta na API)
// editar: recebe a carta já salva

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { CartaSchema, errosPorCampo } from '@/app/libs/schemas';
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
    const [erros, setErros] = useState<Record<string, string>>({});

    async function handleSubmit(e: React.SyntheticEvent) {
        e.preventDefault();

        const dados = {
            quantidade,
            pais,
            precoPago: Number(precoPago),
            foil,
            estado,
        };

        // valida aqui no navegador primeiro
        const result = CartaSchema.safeParse(dados);
        const novosErros: Record<string, string> = result.success ? {} : errosPorCampo(result.error);
        if (precoPago === '') {
            novosErros.precoPago = 'Informe o preço pago (coloca 0 se ganhou a carta)';
        }
        setErros(novosErros);
        if (Object.keys(novosErros).length > 0) {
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
            setErros(resposta.erros ?? {});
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
                    aria-invalid={erros.quantidade ? true : false}
                />
                {erros.quantidade && <small className="campo-erro">{erros.quantidade}</small>}
            </label>

            <label>
                País / idioma da carta
                <select value={pais} onChange={(e) => setPais(e.target.value)} aria-invalid={erros.pais ? true : false}>
                    <option value="" disabled>Escolha...</option>
                    {PAISES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>
                {erros.pais && <small className="campo-erro">{erros.pais}</small>}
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
                    aria-invalid={erros.precoPago ? true : false}
                />
                {erros.precoPago && <small className="campo-erro">{erros.precoPago}</small>}
            </label>

            <label>
                Estado de conservação
                <select value={estado} onChange={(e) => setEstado(e.target.value)} aria-invalid={erros.estado ? true : false}>
                    <option value="" disabled>Escolha...</option>
                    {ESTADOS.map((est) => (
                        <option key={est} value={est}>{est}</option>
                    ))}
                </select>
                {erros.estado && <small className="campo-erro">{erros.estado}</small>}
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
