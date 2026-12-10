import { redirect } from 'next/navigation';
import { deleteSessionCookie } from '../libs/session';

export default function LogoutButton() {
    const logout = async () => {
        'use server';
        await deleteSessionCookie();
        redirect('/login');
    };

    return (
        <form action={logout}>
            <button className="btn-logout">Sair</button>
        </form>
    );
}
