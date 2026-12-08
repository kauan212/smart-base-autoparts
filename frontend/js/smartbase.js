const API_URL = '/api/artigos';

// EXIBIR ACESSO AO PAINEL SOMENTE PARA ADMINISTRADORES
function verificarUsuarioAdmin() {
    const linkPainel = document.getElementById('linkPainelAdmin');
    const token = localStorage.getItem('token');
    const usuarioSalvo = localStorage.getItem('usuario');

    if (!linkPainel || !token || !usuarioSalvo) {
        return;
    }

    try {
        const usuario = JSON.parse(usuarioSalvo);

        if (usuario.tipo === 'admin') {
            linkPainel.hidden = false;
        }

    } catch (erro) {
        console.error('Erro ao verificar usuário:', erro);
        linkPainel.hidden = true;
    }
}

// CONFIGURAR BOTÃO SAIR
function configurarBotaoSair() {
    const btnSair = document.getElementById('btnSairSmartbase');
    const token = localStorage.getItem('token');
    const usuarioSalvo = localStorage.getItem('usuario');

    if (!btnSair || !token || !usuarioSalvo) {
        return;
    }

    try {
        JSON.parse(usuarioSalvo);

        btnSair.hidden = false;

        btnSair.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');

            window.location.href = 'smart-base.html';
        });

    } catch (erro) {
        console.error('Erro ao configurar botão Sair:', erro);
    }
}

let paginaAtual = 1;
let totalPaginas = 1;
let buscaAtual = '';

const listaArtigos = document.getElementById('listaArtigos');
const mensagem = document.getElementById('mensagem');
const campoBusca = document.getElementById('campoBusca');
const filtroCategoria = document.getElementById('filtroCategoria');
const filtroProduto = document.getElementById('filtroProduto');
const btnLimparFiltros = document.getElementById('btnLimparFiltros');
const btnPesquisar = document.getElementById('btnPesquisar');
const totalArtigos = document.getElementById('totalArtigos');
const informacaoPagina = document.getElementById('informacaoPagina');
const paginaAnterior = document.getElementById('paginaAnterior');
const proximaPagina = document.getElementById('proximaPagina');
const statusServidor = document.getElementById('statusServidor');
const statusPonto = document.getElementById('statusPonto');

// CARREGAR OPÇÕES DOS FILTROS
async function carregarOpcoesFiltros() {
    try {
        const resposta = await fetch(`${API_URL}/opcoes`);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar as opções.');
        }

        const dados = await resposta.json();

        dados.categorias.forEach(categoria => {
            const opcao = document.createElement('option');
            opcao.value = categoria.id;
            opcao.textContent = categoria.nome;
            filtroCategoria.appendChild(opcao);
        });

        dados.produtos.forEach(produto => {
            const opcao = document.createElement('option');
            opcao.value = produto.id;
            opcao.textContent = `${produto.nome} (${produto.codigo})`;
            filtroProduto.appendChild(opcao);
        });

    } catch (erro) {
        console.error('Erro ao carregar filtros:', erro);
    }
}

// CARREGAR ARTIGOS
async function carregarArtigos() {
    mensagem.style.display = 'block';
    mensagem.textContent = 'Carregando artigos...';
    listaArtigos.innerHTML = '';

    try {
        const parametros = new URLSearchParams({
            pagina: paginaAtual,
            limite: 9
        });

        if (buscaAtual.trim()) {
            parametros.append('busca', buscaAtual.trim());
        }

                    if (filtroCategoria.value) {
                parametros.append('categoriaId', filtroCategoria.value);
            }

            if (filtroProduto.value) {
                parametros.append('produtoId', filtroProduto.value);
            }

        const resposta = await fetch(`${API_URL}?${parametros}`);

        if (!resposta.ok) {
            throw new Error('Não foi possível consultar os artigos.');
        }

        const dados = await resposta.json();

        totalPaginas = Math.max(1, dados.totalPaginas || 1);

        totalArtigos.textContent =
            `${dados.total} artigo(s) disponível(is)`;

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
            listaArtigos.appendChild(criarCartao(artigo));
        });

    } catch (erro) {
        console.error('Erro ao carregar artigos:', erro);

        mensagem.textContent =
            'Não foi possível carregar os artigos. Verifique se o servidor está funcionando.';

        totalArtigos.textContent = 'Falha na consulta';
    }
}

// CRIAR CARTÃO DE ARTIGO
function criarCartao(artigo) {
    const cartao = document.createElement('article');
    cartao.className = 'cartao-artigo';

    const categoria = artigo.categoria?.nome || 'Sem categoria';

    const resumo = artigo.resumo ||
        (artigo.conteudo || '').substring(0, 140);

    const autor = artigo.autor?.nome || 'Autor não informado';

    const tags = (artigo.tags || [])
        .map(item => item.tag?.nome)
        .filter(Boolean);

    cartao.innerHTML = `
        <span class="cartao-categoria">${escaparHTML(categoria)}</span>

        <h3>${escaparHTML(artigo.titulo)}</h3>

        <p>${escaparHTML(resumo)}</p>

        <div class="cartao-tags">
            ${tags.slice(0, 4).map(tag =>
                `<span>${escaparHTML(tag)}</span>`
            ).join('')}
        </div>

        <div class="cartao-rodape">
            <span>${escaparHTML(autor)}</span>
            <span>Consultar artigo →</span>
        </div>
    `;

    cartao.addEventListener('click', () => {
        abrirArtigo(artigo.id);
    });

    return cartao;
}

// EDITAR ARTIGO
async function editarArtigo(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar o artigo.');
        }

        const artigo = await resposta.json();

        const respostaOpcoes = await fetch(`${API_URL}/opcoes`);

        if (!respostaOpcoes.ok) {
            throw new Error('Não foi possível carregar as opções do formulário.');
        }

        const opcoes = await respostaOpcoes.json();

        exibirFormularioEdicao(artigo, opcoes);

    } catch (erro) {
        console.error('Erro ao abrir edição:', erro);
        alert('Não foi possível abrir o formulário de edição.');
    }
}

// EXIBIR FORMULÁRIO DE EDIÇÃO
function exibirFormularioEdicao(artigo, opcoes) {
    let modal = document.getElementById('modalArtigo');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalArtigo';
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

            <button class="modal-fechar" id="fecharModal">
                Cancelar
            </button>

            <span class="etiqueta">GERENCIAMENTO DE CONTEÚDO</span>

            <h2>Editar artigo</h2>

            <form id="formularioEdicao" class="formulario-edicao">

                <div class="campo-formulario">
                    <label for="editarTitulo">Título *</label>
                    <input
                        type="text"
                        id="editarTitulo"
                        value="${escaparHTML(artigo.titulo)}"
                        required
                    >
                </div>

                <div class="campo-formulario">
                    <label for="editarResumo">Resumo</label>
                    <textarea
                        id="editarResumo"
                    >${escaparHTML(artigo.resumo || '')}</textarea>
                </div>

                <div class="campo-formulario">
                    <label for="editarConteudo">Conteúdo *</label>
                    <textarea
                        id="editarConteudo"
                        required
                    >${escaparHTML(artigo.conteudo || '')}</textarea>
                </div>

                <div class="campo-formulario">
                    <label for="editarAutor">Autor *</label>
                    <select id="editarAutor" required>
                        ${autores}
                    </select>
                </div>

                <div class="campo-formulario">
                    <label for="editarCategoria">Categoria *</label>
                    <select id="editarCategoria" required>
                        ${categorias}
                    </select>
                </div>

                <div class="campo-formulario">
                    <label for="editarProduto">Produto relacionado</label>
                    <select id="editarProduto">
                        <option value="">Nenhum produto</option>
                        ${produtos}
                    </select>
                </div>

                <div class="campo-formulario">
                    <label for="editarTags">Tags</label>
                    <input
                        type="text"
                        id="editarTags"
                        value="${escaparHTML(tags)}"
                        placeholder="Ex.: manutenção, freios, segurança"
                    >
                </div>

                <div class="acoes-formulario">
                    <button type="button" class="btn-cancelar" id="cancelarEdicao">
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

    document.getElementById('fecharModal')
        .addEventListener('click', fecharModal);

    document.getElementById('cancelarEdicao')
        .addEventListener('click', fecharModal);

    document.getElementById('formularioEdicao')
        .addEventListener('submit', evento => {
            evento.preventDefault();
            salvarEdicao(artigo.id);
        });

    modal.onclick = function(evento) {
        if (evento.target === modal) {
            fecharModal();
        }
    };
}

// SALVAR EDIÇÃO DO ARTIGO
async function salvarEdicao(id) {
    const btnSalvar = document.querySelector('.btn-salvar');

    const dados = {
        titulo: document.getElementById('editarTitulo').value.trim(),
        resumo: document.getElementById('editarResumo').value.trim(),
        conteudo: document.getElementById('editarConteudo').value.trim(),
        autorId: Number(document.getElementById('editarAutor').value),
        categoriaId: Number(document.getElementById('editarCategoria').value),
        produtoId: document.getElementById('editarProduto').value
            ? Number(document.getElementById('editarProduto').value)
            : null,
        tags: document.getElementById('editarTags').value
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean)
    };

    if (!dados.titulo || !dados.conteudo ||
        !dados.autorId || !dados.categoriaId) {
        alert('Preencha todos os campos obrigatórios.');
        return;
    }

    btnSalvar.disabled = true;
    btnSalvar.textContent = 'Salvando...';

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem || 'Não foi possível atualizar o artigo.'
            );
        }

        fecharModal();
        await carregarArtigos();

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
async function excluirArtigo(id) {
    const confirmar = confirm(
        'Tem certeza de que deseja excluir este artigo?\n\nEssa ação não poderá ser desfeita.'
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem || 'Não foi possível excluir o artigo.'
            );
        }

        await carregarArtigos();

        alert('Artigo excluído com sucesso!');

    } catch (erro) {
        console.error('Erro ao excluir artigo:', erro);

        alert(
            erro.message || 'Ocorreu um erro ao excluir o artigo.'
        );
    }
}

// ABRIR DETALHES DO ARTIGO
async function abrirArtigo(id) {
    try {
        const resposta = await fetch(`${API_URL}/${id}`);

        if (!resposta.ok) {
            throw new Error('Não foi possível abrir o artigo.');
        }

        const artigo = await resposta.json();

        exibirDetalhes(artigo);

    } catch (erro) {
        console.error(erro);
        alert('Não foi possível carregar os detalhes do artigo.');
    }
}

// EXIBIR DETALHES
function exibirDetalhes(artigo) {
    let modal = document.getElementById('modalArtigo');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modalArtigo';
        modal.className = 'modal-artigo';

        document.body.appendChild(modal);
    }

    const tags = (artigo.tags || [])
        .map(item => item.tag?.nome)
        .filter(Boolean);

    modal.innerHTML = `
        <div class="modal-conteudo">
            <button class="modal-fechar" id="fecharModal">Fechar</button>

            <span class="cartao-categoria">
                ${escaparHTML(artigo.categoria?.nome || 'Sem categoria')}
            </span>

            <h2>${escaparHTML(artigo.titulo)}</h2>

            <p class="modal-resumo">
                ${escaparHTML(artigo.resumo || '')}
            </p>

            <div class="modal-informacoes">
                <span>Autor: ${escaparHTML(artigo.autor?.nome || 'Não informado')}</span>
                <span>Produto: ${escaparHTML(artigo.produto?.nome || 'Não vinculado')}</span>
            </div>

            <div class="modal-texto">
                ${escaparHTML(artigo.conteudo || '').replace(/\n/g, '<br>')}
            </div>

            <div class="cartao-tags">
                ${tags.map(tag =>
                    `<span>${escaparHTML(tag)}</span>`
                ).join('')}
            </div>
        </div>
    `;

    modal.style.display = 'flex';

    document.getElementById('fecharModal').addEventListener('click', fecharModal);

    modal.onclick = function(evento) {
        if (evento.target === modal) {
            fecharModal();
        }
    };

}

// FECHAR MODAL COM ESC
function fecharComEsc(evento) {
    if (evento.key === 'Escape') {
        fecharModal();
    }
}

function fecharModal() {
    const modal = document.getElementById('modalArtigo');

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
function pesquisar() {
    buscaAtual = campoBusca.value.trim();
    paginaAtual = 1;
    carregarArtigos();
}

// LIMPAR FILTROS
function limparFiltros() {
    campoBusca.value = '';
    filtroCategoria.value = '';
    filtroProduto.value = '';

    buscaAtual = '';
    paginaAtual = 1;

    carregarArtigos();
}

btnLimparFiltros.addEventListener('click', limparFiltros);

btnPesquisar.addEventListener('click', pesquisar);

campoBusca.addEventListener('keydown', evento => {
    if (evento.key === 'Enter') {
        pesquisar();
    }
});

// PAGINAÇÃO
paginaAnterior.addEventListener('click', () => {
    if (paginaAtual > 1) {
        paginaAtual--;
        carregarArtigos();
    }
});

proximaPagina.addEventListener('click', () => {
    if (paginaAtual < totalPaginas) {
        paginaAtual++;
        carregarArtigos();
    }
});

// VERIFICAR STATUS DO SERVIDOR
async function verificarStatusServidor() {
    statusServidor.classList.remove('offline');
    statusServidor.classList.add('verificando');

    statusServidor.innerHTML = `
        <span class="status-ponto"></span>
        Verificando servidor...
    `;

    try {
        const resposta = await fetch('/api/status', {
            cache: 'no-store'
        });

        if (!resposta.ok) {
            throw new Error('Servidor indisponível');
        }

        const dados = await resposta.json();

        if (dados.status !== 'online') {
            throw new Error('Servidor indisponível');
        }

        statusServidor.innerHTML = `
            <span class="status-ponto"></span>
            Sistema online
        `;

        statusServidor.classList.remove('offline', 'verificando');

    } catch (erro) {
        statusServidor.innerHTML = `
            <span class="status-ponto"></span>
            Sistema offline
        `;

        statusServidor.classList.remove('verificando');
        statusServidor.classList.add('offline');
    }
}

// CARREGAMENTO INICIAL
verificarUsuarioAdmin();
configurarBotaoSair();
carregarOpcoesFiltros();
carregarArtigos();
verificarStatusServidor();

// VERIFICAR STATUS A CADA 15 SEGUNDOS
setInterval(verificarStatusServidor, 15000);

// FECHAR MODAL COM ESC
document.addEventListener('keydown', function(evento) {
    if (evento.key === 'Escape') {
        fecharModal();
    }
});
