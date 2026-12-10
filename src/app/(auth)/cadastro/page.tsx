'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import userIcon from 'public/user.png';
import passwordIcon from 'public/padlock.png';
import { CadastroSchema, mensagemDeErro } from '@/app/libs/schemas';
import { createUser } from '@/app/libs/credentials';

export default function CadastroPage() {
    const router = useRouter();

    const aoEnviar = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);

        const dados = {
            usuario: String(form.get('usuario') ?? ''),
            email: String(form.get('email') ?? ''),
            senha: String(form.get('senha') ?? ''),
            confirmaSenha: String(form.get('confirmaSenha') ?? ''),
        };

        // aqui tá validando no navegador os campos vazios, email válido, senha >= 4, senhas iguais
        const resultado = CadastroSchema.safeParse(dados);
        if (!resultado.success) {
            toast.error(mensagemDeErro(resultado.error));
            return;
        }

        //e manda pro servidor que vai validar de novo pra checar email únicos e gravar no json
        const retorno = await createUser(dados);

        if (retorno.error) {
            toast.error(retorno.error);
            return;
        }

        toast.success(retorno.success ?? 'Usuário criado');
        router.push('/login');
    };

    return (
        <form className="auth-form" onSubmit={aoEnviar} noValidate>
            <h2>Criar conta</h2>

            <section className="campo">
                <Image src={userIcon} alt="" />
                <input type="text" name="usuario" placeholder="Usuário" aria-label="Usuário" autoComplete="username" />
            </section>

            <section className="campo">
                <Image src={userIcon} alt="" />
                <input type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" />
            </section>

            <section className="campo">
                <Image src={passwordIcon} alt="" />
                <input type="password" name="senha" placeholder="Senha" aria-label="Senha" autoComplete="new-password" />
            </section>

            <section className="campo">
                <Image src={passwordIcon} alt="" />
                <input type="password" name="confirmaSenha" placeholder="Confirmar senha" aria-label="Confirmar senha" autoComplete="new-password" />
            </section>

            <button type="submit">Cadastrar</button>

            <p className="auth-link">
                Já tem conta? <Link href="/login">Entrar</Link>
            </p>
        </form>
    );
}
