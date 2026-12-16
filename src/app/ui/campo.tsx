import Image, { StaticImageData } from 'next/image';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    icone: StaticImageData;
    erro?: string;
}

export default function Campo({ icone, erro, ...resto }: Props) {
    return (
        <div className="campo-grupo">
            <section className="campo">
                <Image src={icone} alt="" />
                <input
                    {...resto}
                    aria-invalid={erro ? true : false}
                />
            </section>
            {erro && <p className="campo-erro">{erro}</p>}
        </div>
    );
}