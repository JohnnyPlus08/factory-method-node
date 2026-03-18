const fs = require('fs');

function abrirArquivoJson(caminho, callback) {
    fs.readFile(caminho, 'utf-8', (erro, conteudo) => {
        if (erro) {
            callback(erro, null);
            return;
        }

        try {
            const dados = JSON.parse(conteudo);
            callback(null, dados);
        } catch (erroParse) {
            callback(erroParse, null);
        }
    });
}

module.exports = abrirArquivoJson;