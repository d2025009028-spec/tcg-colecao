'use client';

import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import userIcon from 'public/user.png';
import passwordIcon from 'public/padlock.png';
import { LoginSchema, errosPorCampo } from '@/app/libs/schemas';
import { validateCredentials } from '@/app/libs/credentials';
import Campo from '@/app/ui/campo';

function focarPrimeiroErro(formulario: HTMLFormElement, erros: Record<string, string>) {
    const campo = Object.keys(erros)[0];
    formulario.querySelector<HTMLInputElement>(`[name="${campo}"]`)?.focus();
}

export default function LoginPage() {
    const [erros, setErros] = useState<Record<string, string>>({});
    const [enviando, setEnviando] = useState(false);

    const aoEnviar = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // não deixa a página recarregar
        const formulario = e.currentTarget;
        const form = new FormData(formulario);

        const dados = {
            usuario: String(form.get('usuario') ?? ''),
            senha: String(form.get('senha') ?? ''),
        };

        // valida no zod
        const resultado = LoginSchema.safeParse(dados);
        if (!resultado.success) {
            focarPrimeiroErro(formulario, errosPorCampo(resultado.error));
            setErros(errosPorCampo(resultado.error));
            return;
        }

        setErros({});

        // se der certo, o servidor já redireciona pra coleção
        setEnviando(true);
        const retorno = await validateCredentials(dados);
        setEnviando(false);

        if (retorno?.error) toast.error(retorno.error);
    };

    return (
        <form className="auth-form" onSubmit={aoEnviar} noValidate>
            <h2>Entrar</h2>

            <Campo icone={userIcon} erro={erros.usuario} type="text" name="usuario" placeholder="Usuário" aria-label="Usuário" autoComplete="username" />
            <Campo icone={passwordIcon} erro={erros.senha} type="password" name="senha" placeholder="Senha" aria-label="Senha" autoComplete="current-password" />

            <button type="submit" disabled={enviando}>{enviando ? 'Entrando...' : 'Entrar'}</button>

            <p className="auth-link">
                Não tem conta? <Link href="/cadastro">Cadastre-se</Link>
            </p>
        </form>
    );
}