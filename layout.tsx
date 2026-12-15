import '@/app/styles/auth.css';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="auth-main">
            <h1>Minha Coleção de Cartas Pokémon TCG</h1>
            {children}
        </main>
    );
}
