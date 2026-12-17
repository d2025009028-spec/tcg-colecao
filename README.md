# Minha Coleção TCG

Nosso grupo fez uma aplicação web para colecionar cartas de Pokémon TCG e poder organizar a própria coleção, sabendo quais cartas tem, em que estado elas estão e quanto gastou com elas.

Projeto final de Programação Web.

## Funcionalidades

- Cadastro e login, com a mensagem de erro embaixo de cada campo
- E-mail e nome de usuário únicos
- Rotas privadas com token JWT guardado em cookie `httpOnly`
- Busca de cartas em português ou inglês, com paginação
- Coleção pessoal (CRUD): adicionar, listar, editar e excluir cartas
- Dados de cada carta: quantidade, país, preço pago, estado de conservação e foil
- Resumo com total de cartas e valor investido
- Telas de carregamento e de erro, com botão de tentar de novo
- Layout adaptado para celular

## Telas

### Login
![Tela de login](docs/login.png)

### Cadastro
![Tela de cadastro](docs/cadastro.png)

### Busca de cartas
![Busca de cartas](docs/busca.png)

### Adicionar carta
![Formulário da carta](docs/formulario.png)

### Minha coleção
![Minha coleção](docs/colecao.png)

## Tecnologias

- **Next.js 15** (App Router), no front-end e no back-end
- **React 19** e **TypeScript**
- **CSS** puro
- **Zod** para validação no navegador e no servidor
- **bcrypt** para criptografar as senhas
- **jose** para os tokens JWT
- **react-hot-toast** para os avisos
- **Arquivos JSON** para guardar os dados
- **API externa:** [TCGdex](https://tcgdex.dev)

## Como rodar

Precisa do Node.js 20 ou mais recente.

1. Instale as dependências: `npm install`
2. Copie o arquivo `.env.example` com o nome `.env`
3. No `.env`, troque o valor de `TOKEN` por um texto aleatório com mais de 32 caracteres
4. Rode: `npm run dev`
5. Acesse http://localhost:3000

## Estrutura

```text
src/
├── app/
│   ├── (auth)/      # login e cadastro
│   ├── buscar/      # busca de cartas
│   ├── colecao/     # listar, adicionar e editar
│   ├── libs/        # arquivos JSON, sessão, validações e API
│   ├── styles/      # CSS
│   └── ui/          # componentes
├── db/              # dados em JSON
└── middleware.ts    # proteção das rotas
```

## Integrantes

- Cauã Cesar Brandão Gonçalves - [@d2025009028-spec](https://github.com/d2025009028-spec)
- Davi Henrique Maia Braga - [@DaviHMBraga](https://github.com/DaviHMBraga)
- Eduardo Antônio dos Santos Silva - [@Eduardo-ASS](https://github.com/Eduardo-ASS)

## Aviso

Esse é um projeto acadêmico feito por nós fãs, alunos da Unifei, então todos os direitos dos personagens pertencem só a Pokémon Company.