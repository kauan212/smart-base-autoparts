# Registro de Uso de Inteligência Artificial (IA_LOG)

## 1. Objetivo

Este documento registra como ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento do projeto **Smart-Base AutoParts – Sistema de Gerenciamento e Recuperação de Informações Automotivas**.

A IA foi utilizada como ferramenta de apoio técnico e educacional, auxiliando no planejamento, na implementação, na resolução de dúvidas, na análise de melhorias e na documentação do sistema.

O desenvolvimento do projeto foi realizado individualmente, com utilização da IA como recurso complementar ao aprendizado e à implementação das funcionalidades.

## 2. Etapas em que a IA foi utilizada

### 2.1. Planejamento e arquitetura

- Apoio na definição do escopo e dos objetivos do sistema.
- Organização da estrutura do projeto.
- Auxílio na escolha da abordagem de persistência de dados.
- Orientação para utilização do PostgreSQL com Docker e Prisma ORM.
- Análise da organização entre frontend, backend e banco de dados.

### 2.2. Modelagem do banco de dados

- Apoio na identificação das entidades necessárias.
- Orientação na definição dos relacionamentos entre as tabelas.
- Sugestões para utilização de chaves primárias, chaves estrangeiras, índices e restrições de unicidade.
- Orientação sobre relacionamentos um-para-muitos e muitos-para-muitos.
- Apoio na implementação de entidades associativas e regras de integridade referencial.
- Orientação para utilização de recursos do Prisma ORM.

### 2.3. Desenvolvimento do backend

- Apoio na organização das rotas e dos controladores.
- Orientação na implementação dos endpoints da API de artigos.
- Auxílio na utilização do Prisma Client para consultas e operações no banco.
- Orientação sobre transações e operações de criação, atualização e exclusão de registros.
- Apoio na implementação de filtros, paginação e consultas por identificador.
- Orientação para organização dos middlewares e controle de acesso às operações administrativas.

### 2.4. Dados de teste

- Apoio na elaboração da estratégia de geração de dados fictícios.
- Orientação na criação de registros para popular as tabelas.
- Auxílio na verificação da quantidade de registros e dos relacionamentos.
- Orientação para utilização de operações de inserção em lote e prevenção de duplicidades.

### 2.5. Testes e correções

- Orientação na execução de comandos pelo terminal.
- Apoio na identificação e correção de problemas durante o desenvolvimento.
- Sugestões de testes para os endpoints da API.
- Verificação de filtros, paginação, pesquisa, consulta por identificador e cadastro de artigos.
- Apoio na validação das operações de atualização e exclusão.
- Orientação para conferir respostas HTTP e alterações diretamente no banco de dados.

### 2.6. Documentação

- Apoio na elaboração e atualização do README.
- Organização do registro de utilização de IA.
- Orientação para documentar a arquitetura e o modelo de dados.
- Apoio na elaboração e revisão do Diagrama Entidade-Relacionamento (DER).
- Revisão das instruções de instalação, configuração e execução do sistema.

### 2.7. Evolução da interface e implementação de filtros

Após a primeira versão do projeto, foi realizada uma análise das funcionalidades existentes com o objetivo de identificar melhorias.

Durante essa análise, foi identificada uma oportunidade de melhoria na interface de consulta de artigos: embora a API já oferecesse suporte a filtros por categoria e produto, esses recursos ainda não estavam disponíveis visualmente para o usuário.

A partir dessa identificação, foram realizadas as seguintes atividades com apoio da IA:

- Análise da estrutura HTML, JavaScript e CSS da interface.
- Verificação dos recursos de filtragem já disponíveis na API.
- Orientação para implementação dos campos de seleção de categoria e produto.
- Integração dos filtros com os parâmetros já existentes na API.
- Implementação da opção de limpar os filtros.
- Adequação visual dos novos componentes e da responsividade da interface.

Após a implementação, foram realizados testes manuais para verificar o funcionamento dos filtros individualmente, em conjunto, a limpeza dos campos e a manutenção dos filtros durante a navegação entre páginas.

### 2.8. Exemplos representativos de solicitações à IA

Os exemplos abaixo representam solicitações realizadas durante o processo de desenvolvimento e evolução do projeto. Foram organizados de forma resumida, sem reproduzir integralmente o histórico das conversas.

**Exemplo 1 — Análise da estrutura existente**

Solicitação: analisar os arquivos do projeto para identificar oportunidades de melhoria, considerando a estrutura atual do banco de dados, backend e frontend.

Contribuição da IA: revisão dos arquivos apresentados e identificação de funcionalidades que poderiam ser aprimoradas sem necessidade de alterações desnecessárias na estrutura do banco.

**Exemplo 2 — Implementação dos filtros**

Solicitação: orientar a implementação de filtros por categoria e produto na interface, aproveitando os recursos que já existiam na API.

Contribuição da IA: fornecimento de orientações e trechos de código para integração dos campos HTML com as consultas JavaScript e aplicação de estilos CSS.

**Exemplo 3 — Testes e validação**

Solicitação: orientar a realização de testes para verificar se os filtros implementados estavam funcionando corretamente.

Contribuição da IA: organização de testes individuais e combinados, incluindo limpeza dos filtros e funcionamento da paginação.

**Exemplo 4 — Versionamento**

Solicitação: orientar a revisão das alterações e o registro da melhoria no Git e GitHub.

Contribuição da IA: orientação para conferência dos arquivos modificados, preparação dos arquivos, criação do commit e publicação no repositório remoto.

### 2.9. Evolução das operações de gerenciamento de artigos

Em uma nova etapa de evolução do projeto, foram implementadas funcionalidades para ampliar as operações disponíveis na API e na interface administrativa.

As atividades realizadas com apoio da IA envolveram:

- Orientação para implementação dos endpoints de atualização (`PUT`) e exclusão (`DELETE`) de artigos.
- Utilização de transações para atualizar os dados dos artigos e seus relacionamentos com tags.
- Implementação de recursos para edição e exclusão de artigos.
- Desenvolvimento de uma interface administrativa própria.
- Implementação de listagem, filtros por status, edição e exclusão de artigos.
- Orientação para realização de testes das operações diretamente na API e pela interface.

As operações foram testadas, incluindo atualização de artigos, preservação dos relacionamentos e exclusão de registros.

### 2.10. Autenticação e painel administrativo

Com a evolução do sistema, foi identificada a necessidade de separar as funcionalidades públicas das operações administrativas.

A IA foi utilizada como apoio nas seguintes atividades:

- Organização da separação entre a consulta pública e o gerenciamento administrativo.
- Orientação para implementação de autenticação utilizando JWT.
- Implementação de mecanismos de autorização para restringir operações administrativas.
- Integração do acesso ao painel administrativo com o fluxo de login.
- Implementação de controles de acesso para diferenciar usuários administradores e usuários comuns.
- Implementação da funcionalidade de logout.
- Adequação da interface para apresentar as opções administrativas somente aos usuários autorizados.

Foram realizados testes para verificar o acesso ao painel, as permissões de cada tipo de usuário, a proteção das operações administrativas e o funcionamento do logout.

### 2.11. Monitoramento e organização da interface

Também foram realizadas melhorias para aprimorar a utilização e a organização do sistema.

Com apoio da IA, foram desenvolvidas as seguintes atividades:

- Implementação de um endpoint para verificar o estado do servidor.
- Integração de um indicador visual de disponibilidade na interface.
- Orientação para atualização periódica do estado da conexão.
- Organização da página inicial para priorizar o acesso ao Smart-Base.
- Preservação do acesso ao e-commerce original por meio de uma rota específica.
- Ajustes de navegação e apresentação das funcionalidades.

As alterações foram verificadas por meio da execução local do sistema e de testes de navegação.

### Exemplos adicionais de solicitações à IA

**Exemplo 5 — Implementação de edição e exclusão**

Solicitação: orientar a implementação de operações para editar e excluir artigos, mantendo a estrutura existente do projeto.

Contribuição da IA: apoio na implementação dos controladores, rotas e operações de persistência utilizando Prisma ORM.

**Exemplo 6 — Testes das operações**

Solicitação: orientar a realização de testes para verificar a atualização e a exclusão de artigos pela API.

Contribuição da IA: organização dos testes de requisições, verificação das respostas e conferência dos registros no banco de dados.

**Exemplo 7 — Autenticação e autorização**

Solicitação: orientar a implementação de controle de acesso para proteger as funcionalidades administrativas do sistema.

Contribuição da IA: apoio na organização da autenticação, utilização de JWT e verificação das permissões necessárias para acessar as operações administrativas.

**Exemplo 8 — Painel administrativo**

Solicitação: desenvolver uma interface administrativa para gerenciar os artigos, permitindo consultar, filtrar, editar e excluir registros.

Contribuição da IA: apoio na estruturação da interface, integração com a API e implementação dos recursos de gerenciamento.

**Exemplo 9 — Revisão da documentação**

Solicitação: revisar a documentação do projeto, confrontando as informações com a implementação existente.

Contribuição da IA: análise do README, do modelo de dados e das configurações do ambiente, com sugestões de correção e atualização.

## 3. Ferramentas e tecnologias utilizadas

Durante o desenvolvimento, foram utilizadas as seguintes tecnologias e ferramentas:

- ChatGPT: apoio ao planejamento, desenvolvimento, resolução de dúvidas e documentação.
- Node.js: ambiente de execução do backend.
- Express: estruturação das rotas e da API.
- PostgreSQL: sistema gerenciador de banco de dados.
- Prisma ORM: mapeamento e manipulação dos dados.
- Docker: execução do banco de dados em contêiner.
- Git e GitHub: versionamento e armazenamento do código-fonte.
- Visual Studio Code: ambiente de desenvolvimento.

## 4. Participação e validação humana

O projeto foi desenvolvido individualmente. As sugestões fornecidas pela Inteligência Artificial foram utilizadas como apoio técnico e educacional durante as diferentes etapas de desenvolvimento.

As decisões sobre as funcionalidades, a organização do sistema e as melhorias implementadas foram conduzidas durante o desenvolvimento, considerando as necessidades identificadas no projeto.

A execução dos comandos, a integração dos arquivos, a análise dos resultados e os testes foram realizados no ambiente de desenvolvimento.

As orientações foram adaptadas à estrutura e às necessidades específicas do Smart-Base AutoParts. Os resultados apresentados pela IA não foram considerados automaticamente corretos: foram conferidos por meio da execução do sistema, da análise dos arquivos e de testes das funcionalidades.

## 5. Considerações finais

A utilização da Inteligência Artificial contribuiu para acelerar o desenvolvimento, esclarecer conceitos técnicos, auxiliar na identificação de problemas e apoiar a evolução das funcionalidades do sistema.

A ferramenta foi utilizada como apoio, sem substituir a necessidade de compreender, executar, testar e validar as funcionalidades implementadas.

O objetivo foi utilizar a IA de maneira complementar ao aprendizado dos conteúdos de Banco de Dados II, especialmente na aplicação de relacionamentos, integridade referencial, persistência de dados, transações e utilização de um ORM avançado.