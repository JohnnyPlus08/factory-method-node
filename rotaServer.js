const abrirArquivoJson = require('./abreArquivoJson');
const executarCallback = require('./callback');

class RespostaFactory {
    criarResposta(req, res) {
        throw new Error('O método criarResposta() deve ser implementado.');
    }
}

function montarPaginaHTML(titulo, subtitulo, conteudo) {
    return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${titulo}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, Helvetica, sans-serif;
                    background: linear-gradient(135deg, #0f172a, #1e293b, #334155);
                    min-height: 100vh;
                    color: white;
                    padding: 30px;
                }

                .container {
                    max-width: 1100px;
                    margin: 0 auto;
                }

                .topo {
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    border-radius: 18px;
                    padding: 30px;
                    margin-bottom: 25px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
                    backdrop-filter: blur(6px);
                }

                h1 {
                    font-size: 2rem;
                    color: #38bdf8;
                    margin-bottom: 10px;
                }

                .subtitulo {
                    color: #cbd5e1;
                    font-size: 1rem;
                }

                .menu {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 12px;
                    margin-top: 22px;
                }

                .btn {
                    display: inline-block;
                    text-decoration: none;
                    background: #38bdf8;
                    color: #0f172a;
                    font-weight: bold;
                    padding: 12px 18px;
                    border-radius: 10px;
                    transition: 0.2s ease;
                }

                .btn:hover {
                    background: #0ea5e9;
                    transform: translateY(-2px);
                }

                .btn-secundario {
                    background: #22c55e;
                    color: white;
                }

                .btn-secundario:hover {
                    background: #16a34a;
                }

                .cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 18px;
                    margin-top: 20px;
                }

                .card {
                    background: rgba(255, 255, 255, 0.08);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                    border-radius: 16px;
                    padding: 20px;
                    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.20);
                }

                .card h2, .card h3 {
                    color: #f8fafc;
                    margin-bottom: 12px;
                }

                .card p {
                    color: #e2e8f0;
                    margin-bottom: 8px;
                    line-height: 1.5;
                }

                .lista {
                    list-style: none;
                    margin-top: 10px;
                }

                .lista li {
                    background: rgba(255, 255, 255, 0.06);
                    padding: 10px 12px;
                    border-radius: 10px;
                    margin-bottom: 10px;
                    color: #e2e8f0;
                }

                .rodape {
                    text-align: center;
                    margin-top: 30px;
                    color: #cbd5e1;
                    font-size: 0.95rem;
                }

                .destaque {
                    color: #facc15;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="topo">
                    <h1>${titulo}</h1>
                    <p class="subtitulo">${subtitulo}</p>

                    <div class="menu">
                        <a class="btn" href="/">🏠 Início</a>
                        <a class="btn" href="/cadastro">👤 Cadastro</a>
                        <a class="btn" href="/catalogo">🛒 Catálogo</a>
                        <a class="btn" href="/dados">📊 Dados</a>
                    </div>
                </div>

                ${conteudo}

                <div class="rodape">
                    <p><span class="destaque">Johnny Plus</span> - FATEC Diadema - DSM</p>
                </div>
            </div>
        </body>
        </html>
    `;
}

class CadastroFactory extends RespostaFactory {
    criarResposta(req, res) {
        abrirArquivoJson('./cadastro.json', (erro, dados) => {
            if (erro) {
                res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Erro',
                    'Não foi possível carregar os cadastros.',
                    `
                    <div class="card">
                        <h2>Erro ao carregar cadastro.json</h2>
                        <p>Verifique se o arquivo existe e se o JSON está correto.</p>
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
                return;
            }

            executarCallback('Rota /cadastro acessada com sucesso.', () => {
                const usuariosHTML = dados.usuarios.map(usuario => `
                    <div class="card">
                        <h3>👤 ${usuario.nome}</h3>
                        <p><strong>ID:</strong> ${usuario.id}</p>
                        <p><strong>Idade:</strong> ${usuario.idade}</p>
                        <p><strong>Curso:</strong> ${usuario.curso}</p>
                        <p><strong>Cidade:</strong> ${usuario.cidade}</p>
                    </div>
                `).join('');

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Página de Cadastros',
                    `Total de usuários cadastrados: ${dados.usuarios.length}`,
                    `
                    <div class="cards">
                        ${usuariosHTML}
                    </div>
                    <div style="margin-top: 20px;">
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
            });
        });
    }
}

class CatalogoFactory extends RespostaFactory {
    criarResposta(req, res) {
        abrirArquivoJson('./catalogo.json', (erro, dados) => {
            if (erro) {
                res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Erro',
                    'Não foi possível carregar o catálogo.',
                    `
                    <div class="card">
                        <h2>Erro ao carregar catalogo.json</h2>
                        <p>Verifique se o arquivo existe e se o JSON está correto.</p>
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
                return;
            }

            executarCallback('Rota /catalogo acessada com sucesso.', () => {
                const produtosHTML = dados.produtos.map(produto => `
                    <div class="card">
                        <h3>🛒 ${produto.nome}</h3>
                        <p><strong>ID:</strong> ${produto.id}</p>
                        <p><strong>Categoria:</strong> ${produto.categoria}</p>
                        <p><strong>Preço:</strong> R$ ${Number(produto.preco).toFixed(2)}</p>
                        <p><strong>Estoque:</strong> ${produto.estoque} unidades</p>
                    </div>
                `).join('');

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Página de Catálogo',
                    `Total de produtos cadastrados: ${dados.produtos.length}`,
                    `
                    <div class="cards">
                        ${produtosHTML}
                    </div>
                    <div style="margin-top: 20px;">
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
            });
        });
    }
}

class DadosFactory extends RespostaFactory {
    criarResposta(req, res) {
        abrirArquivoJson('./dados.json', (erro, dados) => {
            if (erro) {
                res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Erro',
                    'Não foi possível carregar os dados.',
                    `
                    <div class="card">
                        <h2>Erro ao carregar dados.json</h2>
                        <p>Verifique se o arquivo existe e se o JSON está correto.</p>
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
                return;
            }

            executarCallback('Rota /dados acessada com sucesso.', () => {
                const tecnologiasHTML = dados.tecnologias.map(item => `<li>${item}</li>`).join('');
                const objetivosHTML = dados.objetivos.map(item => `<li>${item}</li>`).join('');

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(montarPaginaHTML(
                    'Página de Dados do Projeto',
                    'Informações gerais do sistema e da atividade',
                    `
                    <div class="cards">
                        <div class="card">
                            <h3>📚 Informações Acadêmicas</h3>
                            <p><strong>Instituição:</strong> ${dados.instituicao}</p>
                            <p><strong>Campus:</strong> ${dados.campus}</p>
                            <p><strong>Curso:</strong> ${dados.curso}</p>
                            <p><strong>Disciplina:</strong> ${dados.disciplina}</p>
                            <p><strong>Projeto:</strong> ${dados.projeto}</p>
                            <p><strong>Professor:</strong> ${dados.professor}</p>
                            <p><strong>Semestre:</strong> ${dados.semestre}</p>
                            <p><strong>Prazo:</strong> ${dados.prazoEntrega}</p>
                        </div>

                        <div class="card">
                            <h3>💻 Tecnologias</h3>
                            <ul class="lista">
                                ${tecnologiasHTML}
                            </ul>
                        </div>

                        <div class="card">
                            <h3>🎯 Objetivos</h3>
                            <ul class="lista">
                                ${objetivosHTML}
                            </ul>
                        </div>
                    </div>
                    <div style="margin-top: 20px;">
                        <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
                    </div>
                    `
                ));
            });
        });
    }
}

function selecionarFactory(url) {
    if (url === '/cadastro') {
        return new CadastroFactory();
    }

    if (url === '/catalogo') {
        return new CatalogoFactory();
    }

    if (url === '/dados') {
        return new DadosFactory();
    }

    return null;
}

function paginaInicial() {
    return montarPaginaHTML(
        'FATEC-217_2026-1-TPII - PROJETO 01',
        'Padrão de Projeto GOF - Criacional - Factory Method',
        `
        <div class="cards">
            <div class="card">
                <h2>🚀 Sobre o Projeto</h2>
                <p>Este sistema foi desenvolvido em <strong>Node.js</strong>, sem framework, aplicando o padrão de projeto <strong>Factory Method</strong>.</p>
                <p>O servidor organiza rotas e lê informações em arquivos JSON, mostrando os dados em páginas HTML estilizadas.</p>
            </div>

            <div class="card">
                <h2>📂 Páginas do Sistema</h2>
                <ul class="lista">
                    <li><strong>/</strong> - Página inicial</li>
                    <li><strong>/cadastro</strong> - Lista de usuários cadastrados</li>
                    <li><strong>/catalogo</strong> - Lista de produtos</li>
                    <li><strong>/dados</strong> - Informações do projeto</li>
                </ul>
            </div>

            <div class="card">
                <h2>✅ Entrega</h2>
                <p>Projeto organizado em arquivos separados, com uso de classes, leitura de JSON, rotas funcionais e navegação entre páginas.</p>
                <p>Modelo pronto para apresentação e entrega no GitHub.</p>
            </div>
        </div>
        `
    );
}

function pagina404() {
    return montarPaginaHTML(
        'Erro 404',
        'A rota informada não foi encontrada.',
        `
        <div class="card">
            <h2>❌ Página não encontrada</h2>
            <p>A rota que você tentou acessar não existe.</p>
            <p>Use os botões abaixo para navegar pelo sistema.</p>
            <a class="btn btn-secundario" href="/">⬅ Voltar ao início</a>
        </div>
        `
    );
}

function rotaServer(req, res) {
    const factory = selecionarFactory(req.url);

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(paginaInicial());
        return;
    }

    if (factory) {
        factory.criarResposta(req, res);
        return;
    }

    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(pagina404());
}

module.exports = rotaServer;