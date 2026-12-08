const API_URL = '/api/artigos';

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

        <div class="acoes-artigo">
            <button class="btn-editar" type="button">
                Editar
            </button>

            <button class="btn-excluir" type="button">
                Excluir
            </button>
        </div>
    `;

    cartao.addEventListener('click', () => {
        abrirArtigo(artigo.id);
    });

    const btnEditar = cartao.querySelector('.btn-editar');
    const btnExcluir = cartao.querySelector('.btn-excluir');

    btnEditar.addEventListener('click', evento => {
        evento.stopPropagation();
        editarArtigo(artigo.id);
    });

    btnExcluir.addEventListener('click', evento => {
        evento.stopPropagation();
        excluirArtigo(artigo.id);
    });

    return cartao;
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
