# Registro de Uso de Inteligência Artificial (IA_LOG)

## 1. Objetivo

Este documento registra como ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento do projeto **Smart-Base AutoParts – Sistema de Gerenciamento e Recuperação de Informações Automotivas**.

A IA foi utilizada como ferramenta de apoio técnico e educacional, auxiliando no planejamento, na implementação, na resolução de dúvidas e na documentação do sistema.

## 2. Etapas em que a IA foi utilizada

### 2.1. Planejamento e arquitetura
- Apoio na definição do escopo e dos objetivos do sistema.
- Organização da estrutura do projeto.
- Auxílio na escolha da abordagem de persistência de dados.
- Orientação para utilização do PostgreSQL com Docker e Prisma ORM.

### 2.2. Modelagem do banco de dados
- Apoio na identificação das entidades necessárias.
- Orientação na definição dos relacionamentos entre as tabelas.
- Sugestões para utilização de chaves primárias, chaves estrangeiras, índices e restrições de unicidade.
- Orientação sobre relacionamentos um-para-muitos e muitos-para-muitos.

### 2.3. Desenvolvimento do backend
- Apoio na organização das rotas e dos controladores.
- Orientação na implementação dos endpoints da API de artigos.
- Auxílio na utilização do Prisma Client para consultas e operações no banco.
- Orientação sobre transações e operações de criação e atualização de registros.

### 2.4. Dados de teste
- Apoio na elaboração da estratégia de geração de dados fictícios.
- Orientação na criação de registros para popular as tabelas.
- Auxílio na verificação da quantidade de registros e dos relacionamentos.

### 2.5. Testes e correções
- Orientação na execução de comandos pelo terminal.
- Apoio na identificação e correção de problemas durante o desenvolvimento.
- Sugestões de testes para os endpoints da API.
- Verificação de filtros, paginação, pesquisa, consulta por identificador e cadastro de artigos.

### 2.6. Documentação
- Apoio na elaboração do README.
- Organização do registro de utilização de IA.
- Orientação para documentar a arquitetura e o modelo de dados.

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

Os exemplos abaixo representam solicitações realizadas durante o processo de evolução do projeto. Foram organizados de forma resumida, sem reproduzir integralmente o histórico das conversas.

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

Em uma nova etapa de evolução do projeto, foram implementadas funcionalidades para ampliar as operações disponíveis na API e na interface de consulta de artigos.

As atividades realizadas com apoio da IA envolveram:

- Orientação para implementação do endpoint de atualização de artigos (`PUT`).
- Orientação para implementação do endpoint de exclusão de artigos (`DELETE`).
- Utilização de transações para atualizar os dados dos artigos e seus relacionamentos com tags.
- Implementação dos botões de edição e exclusão nos cartões de artigos.
- Desenvolvimento de ajustes visuais para diferenciar as ações disponíveis.
- Orientação para realização de testes das operações diretamente na API.

Os testes realizados no backend verificaram a atualização de um artigo existente, a preservação de seus relacionamentos e a exclusão de um artigo temporário, incluindo a confirmação de resposta HTTP 404 após sua remoção.

Os botões de edição e exclusão foram adicionados à interface. Entretanto, a integração completa dessas ações com os respectivos formulários e operações ainda permanece em desenvolvimento.

### Exemplos adicionais de solicitações à IA

**Exemplo 5 — Implementação de edição e exclusão**

Solicitação: orientar a implementação de operações para editar e excluir artigos, mantendo a estrutura existente do projeto.

Contribuição da IA: apoio na implementação dos controladores, rotas e operações de persistência utilizando Prisma ORM.

**Exemplo 6 — Testes das operações**

Solicitação: orientar a realização de testes para verificar a atualização e a exclusão de artigos pela API.

Contribuição da IA: organização dos testes de requisições, verificação das respostas e conferência dos registros no banco de dados.

**Exemplo 7 — Evolução da interface**

Solicitação: adicionar opções de edição e exclusão aos cartões de artigos, respeitando o padrão visual existente.

Contribuição da IA: fornecimento de orientações e trechos de código para implementação dos botões e seus estilos CSS.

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

As sugestões fornecidas pela Inteligência Artificial foram utilizadas como apoio ao desenvolvimento.

A execução dos comandos, a integração dos arquivos, a análise dos resultados e os testes foram realizados durante o desenvolvimento do projeto.

As orientações foram adaptadas à estrutura e às necessidades específicas do Smart-Base AutoParts. Os resultados apresentados pela IA não foram considerados automaticamente corretos: foram conferidos por meio da execução do sistema e de testes no ambiente de desenvolvimento.

## 5. Considerações finais

A utilização da Inteligência Artificial contribuiu para acelerar o desenvolvimento, esclarecer conceitos técnicos e auxiliar na identificação de problemas.

A ferramenta foi utilizada como apoio, sem substituir a necessidade de compreender, executar, testar e validar as funcionalidades implementadas.

O objetivo foi utilizar a IA de maneira complementar ao aprendizado dos conteúdos de Banco de Dados II, especialmente na aplicação de relacionamentos, persistência de dados, transações e utilização de um ORM avançado.