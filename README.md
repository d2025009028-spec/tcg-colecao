

## Funcionalidades

- **Autenticação de Usuários:** Cadastro e login com criptografia de senhas (`bcrypt`) e proteção de rotas via sessão JWT (`jose` + Middleware).
- **Busca Integrada (TCGdex API):** Consulta de cartas por nome diretamente na base da TCGdex, exibindo imagens e raridade sem necessidade de chave de API.
- **Gerenciamento da Coleção (CRUD):**
  - Adicionar cartas encontradas na busca à coleção pessoal.
  - Registrar detalhes específicos: **quantidade** (1 a 999), **país/idioma**, **preço pago**, **acabamento foil** e **estado de conservação** (`M`, `NM`, `SP`, `MP`, `HP`, `D`).
  - Editar informações ou remover cartas da coleção.
- **Validação de Formulários:** Validação rigorosa de entradas no cliente e servidor utilizando **Zod**, com feedback visual via notificações (`react-hot-toast`).

---

## Tecnologias Utilizadas

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router + Turbopack)
- **Linguagem:** TypeScript & React 19
- **Estilização:** CSS puro modularizado por domínio (`auth.css`, `colecao.css`, `header.css`)
- **Segurança & Validação:** `bcrypt`, `jose` (JWT), `zod`
- **Persistência:** Arquivos JSON locais (`src/db/usuarios-db.json` e `src/db/colecao-db.json`)
- **API Externa:** [TCGdex API v2](https://tcgdex.dev/)

---

## Estrutura do Projeto

```text
├── public/                 # Imagens estáticas e fallback de carta sem imagem
├── src/
│   ├── app/
│   │   ├── (auth)/         # Páginas de login e cadastro
│   │   ├── buscar/         # Busca de cartas na API TCGdex
│   │   ├── colecao/        # Listagem, adição e edição de cartas da coleção
│   │   ├── libs/           # Conexão com JSON DB, sessão JWT, schemas Zod e cliente TCGdex
│   │   ├── styles/         # Arquivos CSS da aplicação
│   │   └── ui/             # Componentes reutilizáveis (Header, Formulário, Botões)
│   ├── db/                 # Banco de dados local em JSON
│   └── middleware.ts       # Proteção de rotas autenticadas
├── .env.example            # Exemplo de variáveis de ambiente
└── package.json
