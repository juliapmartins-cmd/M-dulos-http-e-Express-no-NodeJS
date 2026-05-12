// Importa o módulo HTTP nativo do Node.js 

const http = require('http'); 

const PORT = 2025 // Define a porta onde o servidor vai funcionar 

// Cria o servidor 

const server = http.createServer((req, res) => { 

// Define o tipo de resposta como texto simples 

res.writeHead(200, { 'Content-Type': 'text/plain' }); 

// Envia a mensagem que aparecerá no navegador 

res.end('Bem-vindo ao servidor nativo! Missão 1 concluída.'); 

}); 

// Faz o servidor começar a escutar na porta 3000 

server.listen(PORT, 'localhost', () => { 

console.log(`Server running at http://localhost:${PORT}/`); 

}); 

 

 

/* 

Para que serve o método http.createServer()? 

R: cria um servidor HTTP que fica à escuta de solicitações em uma porta especificada e executa uma função de retorno de chamada para cada solicitação. 

O que o objeto res (response) faz em uma requisição? 

R: representa a resposta que o servidor envia de volta ao cliente (navegador, aplicativo móvel, etc.) após processar uma requisição 

O que é o Express e por que ele é chamado de "Framework"? 

R: É o framework de aplicação web Node.js mais popular, projetado para construir aplicações web e APIs. frequentemente considerado o framework de servidor padrão de facto para Node.js. 

O que é uma "Rota" (Route) no Express? 

R: Criar manipuladores de rotas modulares, ou seja, caminho que o servidor reconhece para responder algo ao usuário 

*/ 

 