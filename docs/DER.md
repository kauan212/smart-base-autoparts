# Diagrama Entidade-Relacionamento (DER)

## Smart-Base AutoParts

O banco de dados do Smart-Base AutoParts utiliza PostgreSQL e Prisma ORM. O modelo possui oito entidades principais, responsáveis por organizar usuários, categorias, produtos, veículos, aplicações veiculares, artigos técnicos e tags.

## 1. Diagrama

O diagrama utiliza a sintaxe Mermaid, que pode ser renderizada diretamente pelo GitHub.

```mermaid
erDiagram
    Usuario ||--o{ ArtigoConhecimento : escreve
    Categoria ||--o{ ArtigoConhecimento : classifica
    Produto o|--o{ ArtigoConhecimento : referencia
    Produto ||--o{ AplicacaoVeicular : possui
    Veiculo ||--o{ AplicacaoVeicular : compativel
    ArtigoConhecimento ||--o{ ArtigoTag : possui
    Tag ||--o{ ArtigoTag : identifica

    Usuario {
        int id PK
        string nome
        string email UK
        string senhaHash
        TipoUsuario tipo
        boolean ativo
        datetime criadoEm
        datetime atualizadoEm
    }

    Categoria {
        int id PK
        string nome UK
        string descricao "Opcional"
        datetime criadoEm
    }

    Produto {
        int id PK
        string nome
        string codigo UK
        string marca "Opcional"
        string descricao "Opcional"
        datetime criadoEm
    }

    Veiculo {
        int id PK
        string fabricante
        string modelo
        int anoInicio
        int anoFim "Opcional"
        string motor "Opcional"
    }

    AplicacaoVeicular {
        int id PK
        int produtoId FK
        int veiculoId FK
    }

    ArtigoConhecimento {
        int id PK
        string titulo
        string resumo "Opcional"
        string conteudo
        StatusArtigo status
        int autorId FK
        int categoriaId FK
        int produtoId FK "Opcional"
        datetime criadoEm
        datetime atualizadoEm
    }

    Tag {
        int id PK
        string nome UK
    }

    ArtigoTag {
        int artigoId PK, FK
        int tagId PK, FK
    }
```

## 2. Descrição das entidades

| Entidade | Responsabilidade |
|---|---|
| Usuario | Armazena os usuários responsáveis pelo sistema e pela criação dos artigos. |
| Categoria | Organiza os artigos por assunto ou área técnica. |
| Produto | Armazena informações sobre peças e produtos automotivos. |
| Veiculo | Registra fabricantes, modelos, anos e motores dos veículos. |
| AplicacaoVeicular | Relaciona produtos aos veículos compatíveis. |
| ArtigoConhecimento | Armazena os artigos técnicos e suas informações. |
| Tag | Armazena palavras-chave para facilitar a classificação dos artigos. |
| ArtigoTag | Relaciona artigos às respectivas tags. |

## 3. Relacionamentos

- **Usuario e ArtigoConhecimento:** um usuário pode escrever vários artigos. Cada artigo possui obrigatoriamente um autor.
- **Categoria e ArtigoConhecimento:** uma categoria pode classificar vários artigos. Cada artigo pertence obrigatoriamente a uma categoria.
- **Produto e ArtigoConhecimento:** um produto pode estar associado a vários artigos. A associação do produto ao artigo é opcional.
- **Produto e Veiculo:** relacionamento muitos-para-muitos, implementado pela entidade associativa AplicacaoVeicular.
- **ArtigoConhecimento e Tag:** relacionamento muitos-para-muitos, implementado pela entidade associativa ArtigoTag.

### Entidades associativas

**AplicacaoVeicular**

Relaciona produtos e veículos compatíveis. Possui chaves estrangeiras para Produto e Veiculo e uma restrição de unicidade composta sobre `produtoId` e `veiculoId`, impedindo o cadastro duplicado de uma mesma aplicação.

**ArtigoTag**

Relaciona artigos às suas respectivas tags. Utiliza uma chave primária composta pelos campos `artigoId` e `tagId`, garantindo que a mesma tag não seja associada repetidamente ao mesmo artigo.

## 4. Integridade e normalização

O modelo utiliza mecanismos de integridade para garantir a consistência dos dados:

- Chaves primárias para identificar os registros.
- Chaves estrangeiras para manter a integridade referencial.
- Restrições de unicidade para e-mail, código de produto e nomes de categoria e tag.
- Chaves primárias compostas na tabela ArtigoTag.
- Restrição de unicidade composta em AplicacaoVeicular.
- Índices para otimizar consultas frequentes.
- Campos opcionais para representar relacionamentos e informações não obrigatórias.
- Regras de exclusão referencial para controlar a remoção de registros relacionados.

### 4.1. Regras de exclusão

O modelo utiliza diferentes estratégias de exclusão, conforme a dependência entre as entidades:

| Relacionamento | Regra | Comportamento |
|---|---|---|
| Usuario → ArtigoConhecimento | Restrict | Impede a exclusão de um usuário que possua artigos associados. |
| Categoria → ArtigoConhecimento | Restrict | Impede a exclusão de uma categoria que possua artigos associados. |
| Produto → ArtigoConhecimento | SetNull | Mantém o artigo e remove sua referência ao produto excluído. |
| Produto → AplicacaoVeicular | Cascade | Remove as aplicações veiculares associadas ao produto excluído. |
| Veiculo → AplicacaoVeicular | Cascade | Remove as aplicações veiculares associadas ao veículo excluído. |
| ArtigoConhecimento → ArtigoTag | Cascade | Remove as associações de tags quando um artigo é excluído. |
| Tag → ArtigoTag | Cascade | Remove as associações quando uma tag é excluída. |

### 4.2. Índices

O banco utiliza índices para melhorar o desempenho das consultas:

| Entidade | Campo(s) indexado(s) | Finalidade |
|---|---|---|
| Produto | nome | Facilitar pesquisas por nome de produto. |
| Veiculo | fabricante, modelo | Otimizar consultas por fabricante e modelo. |
| ArtigoConhecimento | titulo | Facilitar pesquisas por título. |
| ArtigoConhecimento | categoriaId | Otimizar consultas por categoria. |
| ArtigoConhecimento | autorId | Otimizar consultas por autor. |
| ArtigoConhecimento | status | Otimizar consultas por situação de publicação. |

As restrições de unicidade também criam mecanismos de indexação para os campos correspondentes.

## 5. Enums

O sistema utiliza dois tipos enumerados:

**TipoUsuario**
- ADMIN
- COLABORADOR

**StatusArtigo**
- RASCUNHO
- PUBLICADO
- ARQUIVADO

Esses tipos restringem os valores permitidos para os campos correspondentes, mantendo a padronização dos registros.

## 6. Tecnologia de implementação

A estrutura foi implementada utilizando Prisma ORM, com PostgreSQL como banco de dados relacional.

O arquivo `backend/prisma/schema.prisma` representa as entidades, os campos, os relacionamentos, as restrições de unicidade, os índices e as regras de integridade referencial utilizados pelo sistema.

As migrações do Prisma são utilizadas para controlar a evolução da estrutura do banco de dados.