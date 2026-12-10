import { NextRequest, NextResponse } from 'next/server';
import { isSessionValid } from '@/app/libs/session';

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico)$).*)'],
};

const publicRoutes = ['/login', '/cadastro'];

export async function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname;
    const sessao = await isSessionValid();
    const rotaPublica = publicRoutes.includes(pathname);

    if (!sessao && !rotaPublica) {
        return NextResponse.redirect(new URL('/login', req.nextUrl));
    }

    if (sessao && (rotaPublica || pathname === '/')) {
        return NextResponse.redirect(new URL('/colecao', req.nextUrl));
    }

    return NextResponse.next();
}
