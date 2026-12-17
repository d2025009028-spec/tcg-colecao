'use client';
// tela de erro: o Next mostra essa página quando algo quebra, tipo se a api cair

import { startTransition } from 'react';
import { useRouter } from 'next/navigation';
import '@/app/styles/colecao.css';

export default function ErroPage({ reset }: { error: Error; reset: () => void }) {
    const router = useRouter();

    function tentarDeNovo() {
        startTransition(() => {
            router.refresh(); // pede os dados de novo pro servidor
            reset();          // tira a tela de erro
        });
    }

    return (
        <main className="pagina tela-erro">
            <img src="/meowth-triste.jpg" alt="Meowth chorando" className="erro-imagem" />
            <h1>Prepare-se para encrenca!</h1>
            <p className="info">Não deu pra carregar essa página. Confere sua internet e tenta de novo.</p>
            <button type="button" className="btn-primario" onClick={tentarDeNovo}>
                Tentar de novo
            </button>
        </main>
    );
}