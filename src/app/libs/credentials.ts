'use server';
// parte da autenticação que chama as funções de server action

import { redirect } from 'next/navigation';
import bcrypt from 'bcrypt';
import ConexaoBD from './conexao-bd';
import { createSessionToken } from './session';
import { CadastroSchema, LoginSchema, mensagemDeErro, errosPorCampo } from './schemas';

const ARQUIVO_USUARIOS = 'usuarios-db.json';

interface Usuario {
    id: string;
    usuario: string;
    email: string;
    password: string; // cripto
}

export async function createUser(dados: unknown): Promise<{ error?: string; success?: string; erros?: Record<string, string> }> {
    //tem que validar dnv no servidor
    const resultado = CadastroSchema.safeParse(dados);
    if (!resultado.success) return { error: mensagemDeErro(resultado.error), erros: errosPorCampo(resultado.error) };

    const { usuario, senha } = resultado.data;
    const email = resultado.data.email.toLowerCase();

    const usuarios: Usuario[] = await ConexaoBD.retornaBD(ARQUIVO_USUARIOS);

    // resquisito do email unico
    if (usuarios.some((u) => u.email.toLowerCase() === email)) {
        return { error: 'Este email já está cadastrado', erros: { email: 'Este email já está cadastrado' } };
    }
    if (usuarios.some((u) => u.usuario.toLowerCase() === usuario.toLowerCase())) {
        return { error: 'Este nome de usuário já está em uso', erros: { usuario: 'Este nome de usuário já está em uso' } };
    }

    //só hash da senha
    const hash = await bcrypt.hash(senha, 10);

    usuarios.push({ id: crypto.randomUUID(), usuario, email, password: hash });
    await ConexaoBD.armazenaBD(ARQUIVO_USUARIOS, usuarios);

    return { success: 'Usuário criado com sucesso' };
}

export async function validateCredentials(dados: unknown): Promise<{ error: string, erros?: Record<string, string>} | undefined> {
    const resultado = LoginSchema.safeParse(dados);
    if (!resultado.success) return { error: mensagemDeErro(resultado.error), erros: errosPorCampo(resultado.error)  };

    const { usuario, senha } = resultado.data;

    const usuarios: Usuario[] = await ConexaoBD.retornaBD(ARQUIVO_USUARIOS);
    const encontrado = usuarios.find((u) => u.usuario.toLowerCase() === usuario.toLowerCase());

    // n pode revelar se o user exisste
    const erroGenerico = { error: 'Usuário ou senha incorretos' };

    if (!encontrado) return erroGenerico;

    const senhaConfere = await bcrypt.compare(senha, encontrado.password);
    if (!senhaConfere) return erroGenerico;

    await createSessionToken(encontrado.id, encontrado.usuario);
    redirect('/colecao'); // redirect
}
