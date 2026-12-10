
import { z } from 'zod';

const campoUsuario = z.string().trim().min(1, 'Informe o usuário');

const campoSenha = z
    .string()
    .min(1, 'Informe a senha')
    .min(4, 'A senha precisa ter no mínimo 4 caracteres');

export const LoginSchema = z.object({
    usuario: campoUsuario,
    senha: campoSenha,
});

export const CadastroSchema = z
    .object({
        usuario: campoUsuario,
        email: z.string().trim().min(1, 'Informe o email').email('Email com formato inválido'),
        senha: campoSenha,
        confirmaSenha: z
            .string()
            .min(1, 'Informe a confirmação da senha')
            .min(4, 'A confirmação precisa ter no mínimo 4 caracteres'),
    })
    .refine((dados) => dados.senha === dados.confirmaSenha, {
        message: 'As senhas não conferem',
        path: ['confirmaSenha'],
    });

export type LoginDados = z.infer<typeof LoginSchema>;
export type CadastroDados = z.infer<typeof CadastroSchema>;

// juntas as msgs de erros
export function mensagemDeErro(erro: z.ZodError): string {
    const porCampo = new Map<string, string>();
    for (const issue of erro.issues) {
        const campo = issue.path.join('.');
        if (!porCampo.has(campo)) porCampo.set(campo, issue.message);
    }
    return Array.from(porCampo.values()).join('. ');
}
