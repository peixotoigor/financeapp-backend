// 1. Importamos as ferramentas que acabamos de instalar
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');

// 2. Criamos uma função para iniciar o banco de dados
// A palavra 'async' significa que essa função lida com coisas que demoram um pouquinho (como ler o disco rígido)
async function inicializarBanco() {
    
    // O 'await' manda o código esperar o banco abrir antes de continuar
    const db = await open({
        filename: './banco.db', // Nome do arquivo que será criado na sua pasta
        driver: sqlite3.Database
    });

    // 3. Criamos a nossa Tabela usando a linguagem SQL
    await db.exec(`
        CREATE TABLE IF NOT EXISTS transacoes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            descricao TEXT NOT NULL,
            valor REAL NOT NULL,
            tipo TEXT NOT NULL
        )
    `);

    console.log("Banco de dados conectado e tabela pronta! 🗃️");
    
    // Devolvemos o banco pronto para quem quiser usar
    return db; 
}

// Exportamos a função
module.exports = inicializarBanco;