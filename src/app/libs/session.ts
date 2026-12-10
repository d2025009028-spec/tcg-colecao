// parte que cria confere e apaga o token
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const NOME_DO_COOKIE = 'session';
const UMA_HORA_EM_MS = 60 * 60 * 1000;

export interface UsuarioLogado {
    userId: string;
    usuario: string;
}

// chave secreta vem lá doo env
function chaveSecreta() {
    const segredo = process.env.TOKEN;
    if (!segredo || segredo.length < 16) {
        throw new Error('Defina a variável TOKEN no arquivo .env (mínimo 16 caracteres). Veja o .env.example');
    }
    return new TextEncoder().encode(segredo);
}

// confere o token e valida se tiver errado dá null
async function abrirToken(token: string): Promise<UsuarioLogado | null> {
    try {
        const { payload } = await jwtVerify(token, chaveSecreta(), { algorithms: ['HS256'] });
        if (typeof payload.userId !== 'string' || typeof payload.usuario !== 'string') return null;
        return { userId: payload.userId, usuario: payload.usuario };
    } catch {
        return null; // token é falso  ou expirado
    }
}

//cria e guarda no cookie
export async function createSessionToken(userId: string, usuario: string) {
    const token = await new SignJWT({ userId, usuario })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('1h')
        .sign(chaveSecreta());

    const cookieStore = await cookies();
    cookieStore.set(NOME_DO_COOKIE, token, {
        expires: new Date(Date.now() + UMA_HORA_EM_MS),
        path: '/',
        httpOnly: true, //js n lê
        sameSite: 'lax',
    });
}

export async function getUsuarioLogado(): Promise<UsuarioLogado | null> {
    const cookie = (await cookies()).get(NOME_DO_COOKIE);
    if (!cookie) return null;
    return abrirToken(cookie.value);
}

export async function isSessionValid() {
    return getUsuarioLogado();
}

export async function deleteSessionCookie() {
    (await cookies()).delete(NOME_DO_COOKIE);
}
