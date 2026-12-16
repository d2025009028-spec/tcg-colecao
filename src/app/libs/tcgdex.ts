// tudo que conversa com a API externa (TCGdex) fica aqui
// site: https://tcgdex.dev  (não precisa de chave)
import { CartaDetalheAPI, CartaResumoAPI } from './tipos';

// 'en' é o idioma que tem mais cartas e imagens
const URL_API = 'https://api.tcgdex.net/v2';

export type Idioma = 'pt' | 'en';
export const CARTAS_POR_PAGINA = 20;

// imagem que aparece quando a carta não tem imagem na API
const IMAGEM_PADRAO = '/carta-sem-imagem.svg';

// busca cartas pelo nome
// ex: https://api.tcgdex.net/v2/en/cards?name=pikachu
export async function buscarCartas(nome: string, idioma: Idioma = 'en', pagina = 1): Promise<CartaResumoAPI[]> {
    const url = `${URL_API}/${idioma}/cards?name=${encodeURIComponent(nome)}&pagination:page=${pagina}&pagination:itemsPerPage=${CARTAS_POR_PAGINA}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao buscar cartas na API');
    }

    const cartas = await response.json();
    return cartas;
}

// busca uma carta só pelo id
// ex: https://api.tcgdex.net/v2/en/cards/swsh3-136
export async function buscarCartaPorId(id: string, idioma: Idioma = 'en'): Promise<CartaDetalheAPI | null> {
    const response = await fetch(`${URL_API}/${idioma}/cards/${encodeURIComponent(id)}`);

    // 404 = carta não existe
    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error('Erro ao buscar a carta na API');
    }

    return response.json();
}

// a API manda o link da imagem sem o final, aí a gente completa
// qualidade: 'low' (pequena) ou 'high' (grande)
export function urlDaImagem(imagem: string | undefined, qualidade: string): string {
    if (!imagem) {
        return IMAGEM_PADRAO;
    }

    return `${imagem}/${qualidade}.webp`;
}
