// 1. Essa linha deve ser a PRIMEIRA de todas. Ela abre o arquivo .env e carrega os segredos.
require('dotenv').config();

const express = require('express');
const app = express();

// 2. Agora o servidor pega a porta do arquivo secreto. 
// O "|| 3000" é um plano B: se o arquivo .env sumir, ele usa a 3000 por garantia.
const PORT = process.env.PORTA_SERVIDOR || 3000;

app.use(express.json());
// --- INÍCIO DO NOSSO MIDDLEWARE CUSTOMIZADO ---
// Um middleware sempre recebe 3 coisas: req (pedido), res (resposta) e next (próximo)
const registradorDeLogs = (req, res, next) => {
    // Pegamos a hora atual
    const horaAtual = new Date().toLocaleTimeString();
    
    // Anotamos no terminal o método (ex: GET, POST) e o caminho (ex: /overview)
    console.log(`[${horaAtual}] Nova requisição recebida: ${req.method} ${req.url}`);
    
    // AVISO CRUCIAL: Mandamos o pedido seguir em frente para a rota/controller
    next(); 
};

// Dizemos para o nosso aplicativo usar esse "segurança" em TODOS os pedidos
app.use(registradorDeLogs);
// --- FIM DO NOSSO MIDDLEWARE ---

const overviewRoutes = require('./routes/overview');
app.use('/overview', overviewRoutes);

const inicializarBanco = require('./config/database');

inicializarBanco().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor de Finanças rodando na porta ${PORT} 🚀`);
    });
}).catch((erro) => {
    console.log("Erro ao ligar o banco de dados:", erro);
});