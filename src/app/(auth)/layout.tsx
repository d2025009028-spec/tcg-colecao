import Image from 'next/image';
import logo from 'public/logo-tcg.webp';
import '@/app/styles/auth.css';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="auth-main">
            <Image src={logo} alt="Pokémon Trading Card Game" className="auth-logo" priority />
            <h1>Minha Coleção TCG</h1>
            {children}
        </main>
    );
}