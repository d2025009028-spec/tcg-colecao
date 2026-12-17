//essa parte é só pro esqueleto da carta aparecer enquanto tiver carregando
import '@/app/styles/colecao.css';

export default function Esqueleto({ titulo }: { titulo: string }) {
    return (
        <main className="pagina" aria-busy="true">
            <h1>{titulo}</h1>
            <p className="info">Carregando...</p>
            <section className="grade">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="carta-card">
                        <div className="esqueleto esqueleto-carta" />
                        <div className="esqueleto esqueleto-linha" />
                    </div>
                ))}
            </section>
        </main>
    );
}