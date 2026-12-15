// grava no json
import { promises as fs } from 'fs';
import path from 'path';

function caminhoDoArquivo(arquivo: string) {
    return path.join(process.cwd(), 'src', 'db', arquivo);
}

//devolve a lista
async function retornaBD(arquivo: string): Promise<Array<any>> {
    const dados = await fs.readFile(caminhoDoArquivo(arquivo), 'utf-8');
    return JSON.parse(dados);
}

//escreve lista nova
async function armazenaBD(arquivo: string, dados: any) {
    await fs.writeFile(caminhoDoArquivo(arquivo), JSON.stringify(dados, null, 2));
}

const ConexaoBD = {
    retornaBD,
    armazenaBD,
};

export default ConexaoBD;
