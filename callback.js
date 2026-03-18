function executarCallback(mensagem, callback) {
    console.log(`[LOG]: ${mensagem}`);
    callback();
}

module.exports = executarCallback;