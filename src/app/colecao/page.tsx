import { getUsuarioLogado } from '../libs/session';

//privado pq o middleware barrou se n tem login
// manito monta o crud em cima disso
export default async function ColecaoPage() {
    const usuario = await getUsuarioLogado();

    return (
        <main style={{ maxWidth: 900, margin: '2rem auto', padding: '0 1rem' }}>
            <h1>Minha coleção</h1>
            <p>
                Você está logado como <strong>{usuario?.usuario}</strong> (id: {usuario?.userId}).
            </p>
            <p>Aqui vai a lista de cartas deste usuário.</p>
        </main>
    );
}
