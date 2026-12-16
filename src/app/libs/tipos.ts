// tipos da parte de cartas

// o que a API manda na busca (versão resumida)
export interface CartaResumoAPI {
    id: string;      // ex: "swsh3-136" (coleção + número)
    localId: string; // número da carta na coleção
    name: string;
    image?: string;  // tem carta que vem sem imagem
}

// o que a API manda quando a gente pede uma carta só
export interface CartaDetalheAPI extends CartaResumoAPI {
    rarity: string;
    category: string;
    illustrator?: string;
    set: {
        id: string;
        name: string;
        cardCount: { official: number; total: number };
    };
    variants?: {
        normal?: boolean;
        reverse?: boolean;
        holo?: boolean;
        firstEdition?: boolean;
    };
}

// como a carta fica salva no colecao-db.json
export interface CartaColecao {
    id: string;
    userId: string;

    // vem da API
    cartaId: string;
    nome: string;
    imagem: string;
    colecao: string;
    numero: string;
    raridade: string;

    // vem do formulário
    quantidade: number;
    pais: string;
    precoPago: number;
    foil: boolean;
    estado: string;

    criadoEm: string;
    atualizadoEm: string;
}

// resposta das funções de salvar
export interface Resposta {
    success?: boolean;
    error?: string;
    erros?: Record<string, string>;
}


