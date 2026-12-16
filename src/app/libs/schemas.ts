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

// schema da carta (serve pro adicionar e pro editar)
// nome, imagem e raridade vêm da API, então aqui só entra o que a pessoa digita
export const CartaSchema = z.object({
    quantidade: z.number()
        .int('A quantidade tem que ser um número inteiro')
        .min(1, 'A quantidade mínima é 1')
        .max(999, 'A quantidade máxima é 999'),
    pais: z.string().min(1, 'Escolha o país da carta'),
    precoPago: z.number().min(0, 'O preço não pode ser negativo'),
    foil: z.boolean(),
    estado: z.string().min(1, 'Escolha o estado da carta'),
});

export type CartaDados = z.infer<typeof CartaSchema>;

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

// funcao pra poder devolver a primeira mensagem de erro de cada campo
export function errosPorCampo(erro: z.ZodError): Record<string, string> {
  const erros: Record<string, string> = {};

  for (const issue of erro.issues) {
    const campo = String(issue.path[0] ?? '');

    if (campo && !(campo in erros)) {
      erros[campo] = issue.message;
    }
  }

  return erros;
}