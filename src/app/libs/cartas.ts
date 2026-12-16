'use server';
// funções da coleção de cartas (create, read, update)
// 'use server' = isso roda só no servidor, mesmo sendo chamado pelo formulário
// nenhuma função recebe userId: ele sempre vem do token (cookie), pra ninguém mexer na carta dos outros

import { redirect } from 'next/navigation';
import ConexaoBD from './conexao-bd';
import { getUsuarioLogado } from './session';
import { CartaSchema, errosPorCampo } from './schemas';
import { buscarCartaPorId } from './tcgdex';
import { CartaColecao, Resposta } from './tipos';

const ARQUIVO_COLECAO = 'colecao-db.json';

// pega o usuário logado, se não tiver manda pro login
async function usuarioObrigatorio() {
    const usuario = await getUsuarioLogado();
    if (!usuario) {
        redirect('/login');
    }
    return usuario;
}

// ===== CREATE =====

export async function adicionarCarta(cartaId: string, dados: unknown, idioma?: string): Promise<Resposta> {
    const usuario = await usuarioObrigatorio();

    // valida de novo aqui, porque o navegador pode ser burlado
    const result = CartaSchema.safeParse(dados);
    if (!result.success) {
        return { error: result.error.issues[0].message, erros: errosPorCampo(result.error) };
    }

    // busca a carta na API aqui no servidor
    // assim nome, imagem e raridade não dá pra falsificar
    const cartaAPI = await buscarCartaPorId(cartaId, idioma === 'en' ? 'en' : 'pt');
    if (!cartaAPI) {
        return { error: 'Carta não encontrada na API' };
    }

    const agora = new Date().toISOString();

    const nova: CartaColecao = {
        id: crypto.randomUUID(),
        userId: usuario.userId,

        cartaId: cartaAPI.id,
        nome: cartaAPI.name,
        imagem: cartaAPI.image ?? '',
        colecao: cartaAPI.set.name,
        numero: `${cartaAPI.localId}/${cartaAPI.set.cardCount.official}`,
        raridade: cartaAPI.rarity ?? 'Sem raridade',

        quantidade: result.data.quantidade,
        pais: result.data.pais,
        precoPago: result.data.precoPago,
        foil: result.data.foil,
        estado: result.data.estado,

        criadoEm: agora,
        atualizadoEm: agora,
    };

    // lê o arquivo, coloca a carta nova e salva de volta
    const todas: CartaColecao[] = await ConexaoBD.retornaBD(ARQUIVO_COLECAO);
    todas.push(nova);
    await ConexaoBD.armazenaBD(ARQUIVO_COLECAO, todas);

    return { success: true };
}

// ===== READ =====

// todas as cartas do usuário logado
export async function listarMinhaColecao(): Promise<CartaColecao[]> {
    const usuario = await usuarioObrigatorio();
    const todas: CartaColecao[] = await ConexaoBD.retornaBD(ARQUIVO_COLECAO);

    const minhas = todas.filter((carta) => carta.userId === usuario.userId);

    // as últimas adicionadas aparecem primeiro
    return minhas.reverse();
}

// uma carta só (usada no editar), e só se for do usuário logado
export async function buscarMinhaCarta(id: string): Promise<CartaColecao | null> {
    const usuario = await usuarioObrigatorio();
    const todas: CartaColecao[] = await ConexaoBD.retornaBD(ARQUIVO_COLECAO);

    const carta = todas.find((c) => c.id === id && c.userId === usuario.userId);
    if (!carta) {
        return null;
    }
    return carta;
}


// ===== UPDATE =====

export async function atualizarCarta(id: string, dados: unknown): Promise<Resposta> {
    const usuario = await usuarioObrigatorio();

    const result = CartaSchema.safeParse(dados);
    if (!result.success) {
        return { error: result.error.issues[0].message, erros: errosPorCampo(result.error) };
    }

    const todas: CartaColecao[] = await ConexaoBD.retornaBD(ARQUIVO_COLECAO);

    // acha a posição da carta (tem que ser do usuário logado)
    const posicao = todas.findIndex((c) => c.id === id && c.userId === usuario.userId);
    if (posicao === -1) {
        return { error: 'Carta não encontrada na sua coleção' };
    }

    // troca só o que pode editar, o que veio da API fica igual
    const carta = todas[posicao];
    carta.quantidade = result.data.quantidade;
    carta.pais = result.data.pais;
    carta.precoPago = result.data.precoPago;
    carta.foil = result.data.foil;
    carta.estado = result.data.estado;
    carta.atualizadoEm = new Date().toISOString();

    await ConexaoBD.armazenaBD(ARQUIVO_COLECAO, todas);

    return { success: true };
}

// ===== DELETE =====

export async function removerCarta(id: string): Promise<Resposta> {
    const usuario = await usuarioObrigatorio();
    const todas: CartaColecao[] = await ConexaoBD.retornaBD(ARQUIVO_COLECAO);

    // fica com todas menos a carta com esse id (e desse usuário)
    const restantes = todas.filter((c) => !(c.id === id && c.userId === usuario.userId));
    if (restantes.length === todas.length) {
        return { error: 'Carta não encontrada na sua coleção' };
    }

    await ConexaoBD.armazenaBD(ARQUIVO_COLECAO, restantes);
    return { success: true };
}
