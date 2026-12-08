const API_URL = '/api/artigos';

let paginaAtual = 1;
let totalPaginas = 1;
let buscaAtual = '';
let statusAtual = '';

const listaArtigos = document.getElementById('listaArtigosAdmin');
const mensagem = document.getElementById('mensagemAdmin');
const campoBusca = document.getElementById('campoBuscaAdmin');
const filtroStatus = document.getElementById('filtroStatus');
const totalArtigos = document.getElementById('totalArtigosAdmin');
const informacaoPagina = document.getElementById('informacaoPaginaAdmin');
const paginaAnterior = document.getElementById('paginaAnteriorAdmin');
const proximaPagina = document.getElementById('proximaPaginaAdmin');
const btnPesquisar = document.getElementById('btnPesquisarAdmin');
const btnLimpar = document.getElementById('btnLimparAdmin');
const btnSair = document.getElementById('btnSair');

// VERIFICAR ACESSO DO ADMINISTRADOR
function verificarAcessoAdmin() {
    const token = localStorage.getItem('token');
    const usuarioSalvo = localStorage.getItem('usuario');

    if (!token || !usuarioSalvo) {
        alert('Faça login para acessar o painel administrativo.');
        window.location.href = 'login.html';
        return false;
    }

    try {
        const usuario = JSON.parse(usuarioSalvo);

        if (usuario.tipo !== 'admin') {
            alert('Acesso permitido somente para administradores.');
            window.location.href = 'smart-base.html';
            return false;
        }

    } catch (erro) {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');

        alert('Sessão inválida. Faça login novamente.');
        window.location.href = 'login.html';
        return false;
    }

    return true;
}

// CABEÇALHO DE AUTENTICAÇÃO
function obterCabecalhoAutenticacao() {
    return {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
    };
}

// CARREGAR TODOS OS ARTIGOS
async function carregarArtigosAdmin() {
    mensagem.style.display = 'block';
    mensagem.textContent = 'Carregando artigos...';
    listaArtigos.innerHTML = '';

    try {
        const parametros = new URLSearchParams({
            pagina: paginaAtual,
            limite: 9
        });

        if (buscaAtual) {
            parametros.append('busca', buscaAtual);
        }

        if (statusAtual) {
            parametros.append('status', statusAtual);
        }

        const resposta = await fetch(
            `${API_URL}/admin/todos?${parametros}`,
            {
                headers: obterCabecalhoAutenticacao()
            }
        );

        const dados = await resposta.json();

        if (resposta.status === 401 || resposta.status === 403) {
            throw new Error(
                dados.mensagem || 'Sua sessão expirou ou não possui autorização.'
            );
        }

        if (!resposta.ok) {
            throw new Error(
                dados.mensagem || 'Não foi possível consultar os artigos.'
            );
        }

        totalPaginas = Math.max(1, dados.totalPaginas || 1);

        totalArtigos.textContent =
            `${dados.total} artigo(s) encontrado(s)`;

        informacaoPagina.textContent =
            `Página ${paginaAtual} de ${totalPaginas}`;

        paginaAnterior.disabled = paginaAtual <= 1;
        proximaPagina.disabled = paginaAtual >= totalPaginas;

        if (!dados.artigos || dados.artigos.length === 0) {
            mensagem.textContent = 'Nenhum artigo encontrado.';
            return;
        }

        mensagem.style.display = 'none';

        dados.artigos.forEach(artigo => {
            listaArtigos.appendChild(criarCartaoAdmin(artigo));
        });

    } catch (erro) {
        console.error('Erro ao carregar artigos:', erro);

        mensagem.textContent = erro.message;

        totalArtigos.textContent = 'Falha na consulta';

        if (erro.message.toLowerCase().includes('sessão') ||
            erro.message.toLowerCase().includes('autorização')) {
            alert(erro.message);
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            window.location.href = 'login.html';
        }
    }
}

// CRIAR CARTÃO ADMINISTRATIVO
function criarCartaoAdmin(artigo) {
    const cartao = document.createElement('article');
    cartao.className = 'cartao-admin';

    const categoria = artigo.categoria?.nome || 'Sem categoria';
    const autor = artigo.autor?.nome || 'Autor não informado';

    const resumo = artigo.resumo ||
        (artigo.conteudo || '').substring(0, 140);

    const tags = (artigo.tags || [])
        .map(item => item.tag?.nome)
        .filter(Boolean);

    const status = artigo.status || 'RASCUNHO';

    const nomesStatus = {
        RASCUNHO: 'Rascunho',
        PUBLICADO: 'Publicado',
        ARQUIVADO: 'Arquivado'
    };

    cartao.innerHTML = `
        <span class="cartao-categoria">
            ${escaparHTML(categoria)}
        </span>

        <span class="status-artigo status-${status.toLowerCase()}">
            ${nomesStatus[status] || escaparHTML(status)}
        </span>

        <h3>${escaparHTML(artigo.titulo)}</h3>

        <p>${escaparHTML(resumo)}</p>

        <div class="cartao-tags">
            ${tags.slice(0, 4).map(tag =>
                `<span>${escaparHTML(tag)}</span>`
            ).join('')}
        </div>

        <div class="admin-informacoes-artigo">
            <span>Autor: ${escaparHTML(autor)}</span>
            <span>ID: ${artigo.id}</span>
        </div>

        <div class="acoes-admin">
            <button class="btn-admin-editar" type="button">
                Editar
            </button>

            <button class="btn-admin-excluir" type="button">
                Excluir
            </button>
        </div>
    `;

    cartao.querySelector('.btn-admin-editar')
        .addEventListener('click', () => {
            exibirFormularioEdicao(artigo);
        });

    cartao.querySelector('.btn-admin-excluir')
        .addEventListener('click', () => {
            excluirArtigoAdmin(artigo.id);
        });

    return cartao;
}

// EXIBIR FORMULÁRIO DE EDIÇÃO
async function exibirFormularioEdicao(artigo) {
    try {
        const resposta = await fetch(`${API_URL}/opcoes`);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar as opções do formulário.');
        }

        const opcoes = await resposta.json();

        let modal = document.getElementById('modalAdminArtigo');

        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modalAdminArtigo';
            modal.className = 'modal-artigo';
            document.body.appendChild(modal);
        }

        const autores = opcoes.autores.map(autor => `
            <option value="${autor.id}"
                ${artigo.autorId === autor.id ? 'selected' : ''}>
                ${escaparHTML(autor.nome)}
            </option>
        `).join('');

        const categorias = opcoes.categorias.map(categoria => `
            <option value="${categoria.id}"
                ${artigo.categoriaId === categoria.id ? 'selected' : ''}>
                ${escaparHTML(categoria.nome)}
            </option>
        `).join('');

        const produtos = opcoes.produtos.map(produto => `
            <option value="${produto.id}"
                ${artigo.produtoId === produto.id ? 'selected' : ''}>
                ${escaparHTML(produto.nome)} (${escaparHTML(produto.codigo)})
            </option>
        `).join('');

        const tags = (artigo.tags || [])
            .map(item => item.tag?.nome)
            .filter(Boolean)
            .join(', ');

        modal.innerHTML = `
            <div class="modal-conteudo">

                <button class="modal-fechar" id="fecharModalAdmin">
                    Cancelar
                </button>

                <span class="etiqueta">GERENCIAMENTO DE CONTEÚDO</span>

                <h2>Editar artigo</h2>

                <form id="formularioEdicaoAdmin" class="formulario-edicao">

                    <div class="campo-formulario">
                        <label for="editarTituloAdmin">Título *</label>
                        <input
                            type="text"
                            id="editarTituloAdmin"
                            value="${escaparHTML(artigo.titulo)}"
                            required
                        >
                    </div>

                    <div class="campo-formulario">
                        <label for="editarResumoAdmin">Resumo</label>
                        <textarea id="editarResumoAdmin">${escaparHTML(artigo.resumo || '')}</textarea>
                    </div>

                    <div class="campo-formulario">
                        <label for="editarConteudoAdmin">Conteúdo *</label>
                        <textarea
                            id="editarConteudoAdmin"
                            required
                        >${escaparHTML(artigo.conteudo || '')}</textarea>
                    </div>

                    <div class="campo-formulario">
                        <label for="editarAutorAdmin">Autor *</label>
                        <select id="editarAutorAdmin" required>
                            ${autores}
                        </select>
                    </div>

                    <div class="campo-formulario">
                        <label for="editarCategoriaAdmin">Categoria *</label>
                        <select id="editarCategoriaAdmin" required>
                            ${categorias}
                        </select>
                    </div>

                    <div class="campo-formulario">
                        <label for="editarProdutoAdmin">Produto relacionado</label>
                        <select id="editarProdutoAdmin">
                            <option value="">Nenhum produto</option>
                            ${produtos}
                        </select>
                    </div>

                    <div class="campo-formulario">
                        <label for="editarTagsAdmin">Tags</label>
                        <input
                            type="text"
                            id="editarTagsAdmin"
                            value="${escaparHTML(tags)}"
                            placeholder="Ex.: manutenção, freios, segurança"
                        >
                    </div>

                    <div class="campo-formulario">
                        <label for="editarStatusAdmin">Status do artigo *</label>
                        <select id="editarStatusAdmin" required>
                            <option value="RASCUNHO"
                                ${artigo.status === 'RASCUNHO' ? 'selected' : ''}>
                                Rascunho
                            </option>

                            <option value="PUBLICADO"
                                ${artigo.status === 'PUBLICADO' ? 'selected' : ''}>
                                Publicado
                            </option>

                            <option value="ARQUIVADO"
                                ${artigo.status === 'ARQUIVADO' ? 'selected' : ''}>
                                Arquivado
                            </option>
                        </select>
                    </div>

                    <div class="acoes-formulario">
                        <button
                            type="button"
                            class="btn-cancelar"
                            id="cancelarEdicaoAdmin"
                        >
                            Cancelar
                        </button>

                        <button type="submit" class="btn-salvar">
                            Salvar alterações
                        </button>
                    </div>

                </form>
            </div>
        `;

        modal.style.display = 'flex';

        document.getElementById('fecharModalAdmin')
            .addEventListener('click', fecharModalAdmin);

        document.getElementById('cancelarEdicaoAdmin')
            .addEventListener('click', fecharModalAdmin);

        document.getElementById('formularioEdicaoAdmin')
            .addEventListener('submit', evento => {
                evento.preventDefault();
                salvarEdicaoAdmin(artigo.id);
            });

        modal.onclick = evento => {
            if (evento.target === modal) {
                fecharModalAdmin();
            }
        };

    } catch (erro) {
        console.error('Erro ao abrir edição:', erro);
        alert(erro.message || 'Não foi possível abrir o formulário de edição.');
    }
}

// SALVAR EDIÇÃO
async function salvarEdicaoAdmin(id) {
    const btnSalvar = document.querySelector('#formularioEdicaoAdmin .btn-salvar');

    const dados = {
        titulo: document.getElementById('editarTituloAdmin').value.trim(),
        resumo: document.getElementById('editarResumoAdmin').value.trim(),
        conteudo: document.getElementById('editarConteudoAdmin').value.trim(),
        autorId: Number(document.getElementById('editarAutorAdmin').value),
        categoriaId: Number(document.getElementById('editarCategoriaAdmin').value),
        produtoId: document.getElementById('editarProdutoAdmin').value
            ? Number(document.getElementById('editarProdutoAdmin').value)
            : null,
        tags: document.getElementById('editarTagsAdmin').value
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean),
        status: document.getElementById('editarStatusAdmin').value
    };

    if (!dados.titulo || !dados.conteudo ||
        !dados.autorId || !dados.categoriaId) {
        alert('Preencha os campos obrigatórios.');
        return;
    }

    btnSalvar.disabled = true;
    btnSalvar.textContent = 'Salvando...';

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...obterCabecalhoAutenticacao()
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem || 'Não foi possível atualizar o artigo.'
            );
        }

        fecharModalAdmin();
        await carregarArtigosAdmin();

        alert('Artigo atualizado com sucesso!');

    } catch (erro) {
        console.error('Erro ao salvar edição:', erro);
        alert(erro.message || 'Erro ao atualizar o artigo.');

    } finally {
        btnSalvar.disabled = false;
        btnSalvar.textContent = 'Salvar alterações';
    }
}

// EXCLUIR ARTIGO
async function excluirArtigoAdmin(id) {
    const confirmar = confirm(
        'Tem certeza de que deseja excluir este artigo?\n\nEssa ação não poderá ser desfeita.'
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: obterCabecalhoAutenticacao()
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem || 'Não foi possível excluir o artigo.'
            );
        }

        await carregarArtigosAdmin();

        alert('Artigo excluído com sucesso!');

    } catch (erro) {
        console.error('Erro ao excluir artigo:', erro);
        alert(erro.message || 'Ocorreu um erro ao excluir o artigo.');
    }
}

// FECHAR MODAL
function fecharModalAdmin() {
    const modal = document.getElementById('modalAdminArtigo');

    if (modal) {
        modal.style.display = 'none';
    }
}

// PROTEÇÃO CONTRA HTML INJETADO
function escaparHTML(valor) {
    return String(valor ?? '').replace(/[&<>"']/g, caractere => {
        const entidades = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entidades[caractere];
    });
}

// PESQUISAR
function pesquisarAdmin() {
    buscaAtual = campoBusca.value.trim();
    statusAtual = filtroStatus.value;
    paginaAtual = 1;

    carregarArtigosAdmin();
}

// LIMPAR FILTROS
function limparFiltrosAdmin() {
    campoBusca.value = '';
    filtroStatus.value = '';

    buscaAtual = '';
    statusAtual = '';
    paginaAtual = 1;

    carregarArtigosAdmin();
}

// EVENTOS DOS FILTROS
btnPesquisar.addEventListener('click', pesquisarAdmin);

btnLimpar.addEventListener('click', limparFiltrosAdmin);

campoBusca.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') {
        pesquisarAdmin();
    }
});

filtroStatus.addEventListener('change', () => {
    pesquisarAdmin();
});

// PAGINAÇÃO
paginaAnterior.addEventListener('click', () => {
    if (paginaAtual > 1) {
        paginaAtual--;
        carregarArtigosAdmin();
    }
});

proximaPagina.addEventListener('click', () => {
    if (paginaAtual < totalPaginas) {
        paginaAtual++;
        carregarArtigosAdmin();
    }
});

// SAIR DO PAINEL
btnSair.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    window.location.href = 'login.html';
});

// FECHAR MODAL COM ESC
document.addEventListener('keydown', evento => {
    if (evento.key === 'Escape') {
        fecharModalAdmin();
    }
});

// INICIALIZAÇÃO
if (verificarAcessoAdmin()) {
    carregarArtigosAdmin();
}