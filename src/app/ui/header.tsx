import Link from 'next/link';
import '@/app/styles/header.css';
import { getUsuarioLogado } from '../libs/session';
import LogoutButton from './logout-btn';

export default async function Header() {
    const usuarioLogado = await getUsuarioLogado();

    return (
        <header>
            <strong>Minha Coleção TCG</strong>
            {usuarioLogado && (
                <>
                    <nav className="header-nav">
                        <Link href="/colecao">Minha coleção</Link>
                        <Link href="/buscar">Buscar cartas</Link>
                    </nav>
                    <div className="header-usuario">
                        <span>Olá, {usuarioLogado.usuario}</span>
                        <LogoutButton />
                    </div>
                </>
            )}
        </header>
    );
}
