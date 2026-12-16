'use client';
// botão de excluir carta da coleção
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { removerCarta } from '@/app/libs/cartas';

interface Props {
    id: string;
    nome: string;
}

export default function RemoverButton({ id, nome }: Props) {
    const router = useRouter();

    async function handleClick() {
        // pergunta antes de apagar
        if (!confirm(`Remover ${nome} da coleção?`)) {
            return;
        }

        const resposta = await removerCarta(id);
        if (resposta.error) {
            toast.error(resposta.error);
            return;
        }

        toast.success('Carta removida da coleção');
        router.refresh();
    }

    return (
        <button type="button" className="btn-perigo" onClick={handleClick}>
            Excluir
        </button>
    );
}
