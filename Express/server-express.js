const express = require("express") // Importa o express 

const app = express() // cria o app 

const PORT = 8080 // define a porta do servidor 

app.get('/', (req, res) => { // rota principal 

// Envia uma mensagem de boas-vindas 

res.send('Bem-vindo ao servidor Express!'); 

}); 

// Rota perfil 

app.get('/perfil', (req, res) => { 

res.json({ //retorna dados em jons 

nome: 'Julia', 

turma: 'Devald' 

}); 

}); 

//rota 404 (não encontrada) 

app.use((req, res) => { 

res.status(404).send('Ops! Caminho não encontrado.'); 

}); 

// inicia o servidor 

app.listen(PORT, () => { 

// Mostra no terminal que o servidor está funcionando 

console.log(`Servidor Express rodando em http://localhost:${PORT}`); 

}); 

 