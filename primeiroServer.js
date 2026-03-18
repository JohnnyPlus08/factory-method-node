const http = require('http');
const rotaServer = require('./rotaServer');

const PORT = 3000;

const server = http.createServer((req, res) => {
    rotaServer(req, res);
});

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});