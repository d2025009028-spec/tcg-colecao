import Image from 'next/image';
import Link from 'next/link';
import logo from 'public/logo-tcg.webp';
import '@/app/styles/header.css';
import { getUsuarioLogado } from '../libs/session';
import LogoutButton from './logout-btn';

export default async function Header() {
    const usuarioLogado = await getUsuarioLogado();

    return (
        <header>
            {/* no login a logo grande já aparece no meio, então aqui fica o nome */}
            {usuarioLogado ? (
                <Image src={logo} alt="Minha Coleção TCG" className="header-logo" priority />
            ) : (
                <strong>Minha Coleção TCG</strong>
            )}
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