import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import '@/app/globals.css';
import '@/app/styles/tema.css';
import Header from './ui/header';

export const metadata: Metadata = {
    title: 'Minha Coleção TCG',
    description: 'Registre e organize suas cartas de Pokémon TCG',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="pt-BR">
            <body>
                <Header />
                {children}
                <Toaster position="top-right" />
            </body>
        </html>
    );
}
