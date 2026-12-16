'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import userIcon from 'public/user.png';
import passwordIcon from 'public/padlock.png';
import { CadastroSchema, errosPorCampo } from '@/app/libs/schemas';
import { createUser } from '@/app/libs/credentials';
import Campo from '@/app/ui/campo';

function focarPrimeiroErro(formulario: HTMLFormElement, erros: Record<string, string>) {
    const campo = Object.keys(erros)[0];
    formulario.querySelector<HTMLInputElement>(`[name="${campo}"]`)?.focus();
}

export default function CadastroPage() {
    const router = useRouter();
    const [erros, setErros] = useState<Record<string, string>>({});
    const [enviando, setEnviando] = useState(false);


    const aoEnviar = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formulario = e.currentTarget;
        const form = new FormData(e.currentTarget);

        const dados = {
            usuario: String(form.get('usuario') ?? ''),
            email: String(form.get('email') ?? ''),
            senha: String(form.get('senha') ?? ''),
            confirmaSenha: String(form.get('confirmaSenha') ?? ''),
        };

        //validando no navegador os campos vazios email válido, senha >= 4, senhas iguais
        const resultado = CadastroSchema.safeParse(dados);
        if (!resultado.success) {
            focarPrimeiroErro(formulario, errosPorCampo(resultado.error));
            setErros(errosPorCampo(resultado.error));
            return;
        }

        setErros({});

        //e manda pro servidor que vai validar de novo pra checar email únicos e gravar no json
        setEnviando(true);
        const retorno = await createUser(dados);
        setEnviando(false);

        if (retorno.error) {
            if (retorno.erros) {
                focarPrimeiroErro(formulario, retorno.erros);
                setErros(retorno.erros);
            } else {
                toast.error(retorno.error);
            }
            return;
        }

        toast.success(retorno.success ?? 'Usuário criado');
        router.push('/login');
    };

    return (
        <form className="auth-form" onSubmit={aoEnviar} noValidate>
            <h2>Criar conta</h2>

            <Campo icone={userIcon} erro={erros.usuario} type="text" name="usuario" placeholder="Usuário" aria-label="Usuário" autoComplete="username" />
            <Campo icone={userIcon} erro={erros.email} type="email" name="email" placeholder="Email" aria-label="Email" autoComplete="email" />
            <Campo icone={passwordIcon} erro={erros.senha} type="password" name="senha" placeholder="Senha" aria-label="Senha" autoComplete="new-password" />
            <Campo icone={passwordIcon} erro={erros.confirmaSenha} type="password" name="confirmaSenha" placeholder="Confirmar senha" aria-label="Confirmar senha" autoComplete="new-password" />

            <button type="submit" disabled={enviando}>{enviando ? 'Enviando...' : 'Cadastrar'}</button>

            <p className="auth-link">
                Já tem conta? <Link href="/login">Entrar</Link>
            </p>
        </form>
    );
}