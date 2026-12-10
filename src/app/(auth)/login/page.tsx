'use client'; 

import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import userIcon from 'public/user.png';
import passwordIcon from 'public/padlock.png';
import { LoginSchema, mensagemDeErro } from '@/app/libs/schemas';
import { validateCredentials } from '@/app/libs/credentials';

export default function LoginPage() {
    const aoEnviar = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // isso aqui é pra não deixar a pagina recarregar
        const form = new FormData(e.currentTarget);

        const dados = {
            usuario: String(form.get('usuario') ?? ''),
            senha: String(form.get('senha') ?? ''),
        };

        //valida no zod
        const resultado = LoginSchema.safeParse(dados);
        if (!resultado.success) {
            toast.error(mensagemDeErro(resultado.error));
            return;
        }

        //se tiver tudo certo direciona pra coleção
        const retorno = await validateCredentials(dados);
        if (retorno?.error) toast.error(retorno.error);
    };

    return (
        <form className="auth-form" onSubmit={aoEnviar} noValidate>
            <h2>Entrar</h2>

            <section className="campo">
                <Image src={userIcon} alt="" />
                <input type="text" name="usuario" placeholder="Usuário" aria-label="Usuário" autoComplete="username" />
            </section>

            <section className="campo">
                <Image src={passwordIcon} alt="" />
                <input type="password" name="senha" placeholder="Senha" aria-label="Senha" autoComplete="current-password" />
            </section>

            <button type="submit">Entrar</button>

            <p className="auth-link">
                Não tem conta? <Link href="/cadastro">Cadastre-se</Link>
            </p>
        </form>
    );
}
