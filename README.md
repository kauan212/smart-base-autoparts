# Smart-Base AutoParts

### Sistema de Gerenciamento e Recuperação de Informações Automotivas

## 1. Sobre o projeto

O Smart-Base AutoParts é um sistema de gerenciamento e recuperação de informações técnicas automotivas. Seu objetivo é organizar conhecimentos relacionados a produtos, componentes, veículos, aplicações e procedimentos de manutenção.

A aplicação possui uma API REST desenvolvida em Node.js e Express, com persistência de dados no PostgreSQL por meio do Prisma ORM. Também conta com uma interface web para consulta de artigos técnicos e um painel administrativo para cadastro, edição, exclusão e gerenciamento de publicações.

O projeto foi desenvolvido individualmente como trabalho acadêmico da disciplina de Banco de Dados II.

## 2. Tecnologias utilizadas

- Node.js 22
- Express 5
- PostgreSQL 16
- Prisma ORM 6
- Docker e Docker Compose
- JavaScript
- HTML5 e CSS3
- Git e GitHub

## 3. Arquitetura

O projeto utiliza uma arquitetura organizada em camadas:

- **Rotas:** definem os endpoints disponíveis na API.
- **Controladores:** concentram a lógica de processamento das requisições.
- **Middlewares:** realizam verificações de autenticação e autorização.
- **Prisma Client:** realiza a comunicação entre a aplicação e o banco de dados.
- **PostgreSQL:** armazena as informações da aplicação.
- **Frontend:** disponibiliza interfaces para consulta pública e gerenciamento administrativo dos artigos.

## 4. Modelagem do banco de dados

O banco de dados possui oito entidades principais:

| Entidade | Descrição |
|---|---|
| Usuario | Armazena os usuários do sistema. |
| Categoria | Organiza os artigos por assunto. |
| Produto | Armazena informações dos produtos automotivos. |
| Veiculo | Armazena fabricantes, modelos e características dos veículos. |
| AplicacaoVeicular | Relaciona produtos e veículos compatíveis. |
| ArtigoConhecimento | Armazena artigos e informações técnicas. |
| Tag | Armazena palavras-chave para classificação. |
| ArtigoTag | Relaciona artigos e tags. |

### Relacionamentos

- Um usuário pode cadastrar vários artigos.
- Uma categoria pode possuir vários artigos.
- Um produto pode estar relacionado a vários artigos.
- Um produto pode possuir aplicações em vários veículos.
- Um veículo pode estar relacionado a vários produtos.
- Um artigo pode possuir várias tags.
- Uma tag pode estar associada a vários artigos.

A modelagem utiliza chaves primárias, chaves estrangeiras, restrições de unicidade, índices e relacionamentos explícitos.

O diagrama entidade-relacionamento está disponível em `docs/DER.md`.

## 5. Diferencial técnico — Trilha A: Prisma ORM avançado

O projeto utiliza o Prisma ORM como abordagem principal de persistência, contemplando os seguintes recursos:

- Modelagem de entidades e relacionamentos.
- Migrações para controle da estrutura do banco.
- Relacionamentos 1:N e N:N.
- Tabelas associativas explícitas.
- Restrições de unicidade e integridade referencial.
- Índices para otimização de consultas.
- Transações para operações relacionadas.
- Operações `upsert` para criação ou reutilização de tags.
- Consultas relacionais utilizando `include` e `select`.

As transações são utilizadas para executar conjuntamente a consulta paginada e a contagem de registros, além de garantir que o cadastro e a edição de artigos e suas respectivas tags sejam processados de maneira consistente.

O cadastro e a edição utilizam operações `upsert` para reutilizar tags existentes ou criar novas, evitando duplicações.

## 6. Estrutura do projeto

```text
smart-base-autoparts/
│
├── backend/
│   ├── controladores/
│   │   ├── artigoController.js
│   │   └── artigoOpcoesController.js
│   │
│   ├── rotas/
│   │   └── artigoRotas.js
│   │
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── dados/
│   ├── middlewares/
│   ├── .env.example
│   ├── package.json
│   ├── prisma.config.ts
│   ├── prismaClient.js
│   ├── seed.js
│   ├── servidor.js
│   └── verificar-banco.js
│
├── frontend/
│   ├── css/
│   │   ├── admin-smartbase.css
│   │   ├── cadastro-artigo.css
│   │   └── smartbase.css
│   │
│   ├── js/
│   │   ├── admin-smartbase.js
│   │   ├── cadastro-artigo.js
│   │   └── smartbase.js
│   │
│   ├── admin-smartbase.html
│   ├── cadastro-artigo.html
│   ├── smart-base.html
│   └── index.html
│
├── docs/
│   ├── DER.md
│   └── EVOLUCAO_FILTROS.md
│
├── docker-compose.yml
├── .gitignore
├── IA_LOG.md
└── README.md
```

## 7. Funcionalidades

### 7.1. Consulta pública de artigos

A interface principal permite:

- Listar artigos técnicos publicados.
- Pesquisar artigos por texto.
- Filtrar artigos por categoria.
- Filtrar artigos por produto.
- Combinar os filtros de categoria e produto.
- Limpar os filtros e restaurar a listagem original.
- Consultar informações detalhadas.
- Visualizar categorias, autores, produtos e tags.
- Navegar pelos resultados utilizando paginação, mantendo os filtros selecionados.
- Visualizar o estado de disponibilidade do servidor.

A interface pública apresenta somente artigos publicados.

### 7.2. Cadastro de artigos

A interface de cadastro permite:

- Informar título, resumo e conteúdo técnico.
- Selecionar um autor.
- Selecionar uma categoria.
- Vincular um produto, quando necessário.
- Informar tags separadas por vírgulas.
- Definir o status do artigo:
  - RASCUNHO;
  - PUBLICADO;
  - ARQUIVADO.

O cadastro utiliza autenticação de administrador e registra as informações diretamente no banco de dados.

A interface apresenta mensagens de sucesso ou erro para orientar o usuário durante a operação.

### 7.3. Painel administrativo

O sistema possui um painel administrativo específico para gerenciamento dos artigos.

Entre suas funcionalidades estão:

- Listar todos os artigos cadastrados.
- Consultar artigos independentemente do status.
- Filtrar artigos por status.
- Visualizar informações dos artigos.
- Editar artigos existentes.
- Alterar o status de publicação.
- Atualizar categorias, autores, produtos e tags.
- Excluir artigos cadastrados.
- Navegar pelos resultados utilizando paginação.

O painel é restrito a usuários administradores, com verificações de autenticação e autorização realizadas no backend.

### 7.4. Autenticação e autorização

O sistema utiliza autenticação baseada em tokens JWT.

As funcionalidades administrativas exigem um token válido e permissão de administrador.

As verificações são realizadas por middlewares no backend, impedindo que usuários sem autorização executem operações administrativas diretamente pela API.

O acesso público à consulta de artigos publicados permanece disponível sem necessidade de login.

### 7.5. Monitoramento do servidor

A interface apresenta um indicador visual do estado do servidor, realizando verificações periódicas por meio do endpoint `/api/status`.

O indicador informa se a aplicação está online ou indisponível.

## 8. Requisitos para execução

- Node.js 22 ou superior.
- npm.
- Docker Desktop.
- Git.

## 9. Instalação e configuração

### 9.1. Clonar o repositório

```bash
git clone https://github.com/kauan212/smart-base-autoparts.git
```

Acessar a pasta:

```bash
cd smart-base-autoparts
```

### 9.2. Iniciar o PostgreSQL

Na pasta principal:

```bash
docker compose up -d
```

O Docker Compose inicia um container PostgreSQL 16 e utiliza um volume persistente para armazenar os dados.

### 9.3. Configurar o backend

Entrar na pasta:

```bash
cd backend
```

Instalar as dependências:

```bash
npm install
```

Criar o arquivo `.env` a partir do modelo `.env.example`.

Configurar as variáveis de ambiente conforme o arquivo .env.example, incluindo DATABASE_URL, responsável pela conexão com o PostgreSQL, e JWT_SECRET, utilizada para assinatura e validação dos tokens JWT. Recomenda-se utilizar uma chave secreta própria, forte e aleatória.

Exemplo de conexão:

```env
DATABASE_URL="postgresql://smartbase:smartbase123@localhost:5432/smartbase?schema=public"
```

Não publicar o arquivo `.env` no GitHub.

### 9.4. Aplicar as migrações

Com o PostgreSQL em execução e as variáveis de ambiente configuradas:

```bash
npx prisma migrate deploy
```

Esse comando aplica as migrações existentes no projeto.

### 9.5. Popular o banco de dados

Executar:

```bash
node seed.js
```

O script realiza a inserção de dados fictícios para utilização e testes da aplicação.

### 9.6. Inicializar a aplicação

Na pasta `backend`, executar:

```bash
npm run dev
```

Ou:

```bash
npm start
```

A API e as interfaces web estarão disponíveis por meio do servidor local.

## 10. Acesso à aplicação

Com o servidor em execução, utilizar os seguintes endereços:

| Recurso | Endereço |
|---|---|
| Página inicial da Smart-Base | `http://localhost:3000` |
| Consulta pública de artigos | `http://localhost:3000/smart-base.html` |
| Cadastro de artigos | `http://localhost:3000/cadastro-artigo.html` |
| Painel administrativo | `http://localhost:3000/admin-smartbase.html` |
| E-commerce original | `http://localhost:3000/index.html` |
| API de artigos | `http://localhost:3000/api/artigos` |
| Opções para cadastro e filtros | `http://localhost:3000/api/artigos/opcoes` |
| Status do servidor | `http://localhost:3000/api/status` |

## 11. Endpoints da API

### Listar artigos

**GET** `/api/artigos`

Retorna artigos publicados com informações relacionadas de categoria, autor, produto e tags.

Parâmetros opcionais:

| Parâmetro | Descrição |
|---|---|
| busca | Pesquisa por título, resumo ou conteúdo. |
| categoriaId | Filtra por categoria. |
| produtoId | Filtra por produto. |
| pagina | Define a página de resultados. |
| limite | Define a quantidade de resultados. |

Exemplo:

```text
GET /api/artigos?pagina=1&limite=5
```

### Pesquisar artigos

```text
GET /api/artigos?busca=Filtro%20de%20oleo
```

### Filtrar por categoria

```text
GET /api/artigos?categoriaId=1&limite=5
```

### Filtrar por produto

```text
GET /api/artigos?produtoId=1&limite=5
```

### Combinar filtros

```text
GET /api/artigos?categoriaId=1&produtoId=1&pagina=1&limite=5
```

### Buscar artigo por ID

**GET** `/api/artigos/:id`

Exemplo:

```text
GET /api/artigos/2
```

Retorna os dados do artigo e seus relacionamentos, desde que esteja publicado.

Caso o artigo não seja encontrado ou não esteja publicado, a API retorna HTTP 404.

### Consultar opções de cadastro e filtros

**GET** `/api/artigos/opcoes`

Retorna os autores, categorias e produtos disponíveis para preenchimento do formulário de cadastro e carregamento dos filtros da interface.

### Cadastrar artigo

**POST** `/api/artigos`

Operação restrita a administradores autenticados.

Exemplo de corpo JSON:

```json
{
  "titulo": "Manutenção do filtro de óleo",
  "resumo": "Informações sobre manutenção preventiva.",
  "conteudo": "Descrição técnica do procedimento de manutenção.",
  "autorId": 1,
  "categoriaId": 1,
  "produtoId": 1,
  "status": "RASCUNHO",
  "tags": [
    "Manutenção",
    "Prevenção",
    "Motor"
  ]
}
```

A requisição deve incluir um token JWT válido no cabeçalho `Authorization`, utilizando o formato Bearer.

O cadastro utiliza transação para registrar