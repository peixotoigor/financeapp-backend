// 1. Importamos o nosso arquivo de configuração do banco
const inicializarBanco = require('../config/database');

// O parâmetro 'filtroTipo' agora é opcional
const buscarTodas = async (filtroTipo) => {
    const db = await inicializarBanco(); 
    
    // Se o Controller enviar um filtro (ex: 'entrada' ou 'saida')
    if (filtroTipo) {
        // Buscamos apenas as linhas onde a coluna 'tipo' é igual ao filtro
        return await db.all('SELECT * FROM transacoes WHERE tipo = ?', [filtroTipo]);
    }
    
    // Se não tiver filtro nenhum, trazemos a tabela inteira como antes
    return await db.all('SELECT * FROM transacoes'); 
};

// SALVAR (POST) - Insere uma linha nova
const adicionar = async (novaTransacao) => {
    const db = await inicializarBanco();
    
    // INSERT INTO adiciona dados. Os pontos de interrogação (?) são uma medida de segurança
    // para evitar que hackers injetem códigos maliciosos no nosso banco.
    const comandoSql = 'INSERT INTO transacoes (descricao, valor, tipo) VALUES (?, ?, ?)';
    const valores = [novaTransacao.descricao, novaTransacao.valor, novaTransacao.tipo];
    
    // O 'run' executa a ação. O resultado contém o ID da linha que acabou de ser criada.
    const resultado = await db.run(comandoSql, valores);
    
    // Devolvemos a transação salva, agora com o ID oficial gerado pelo banco
    return { id: resultado.lastID, ...novaTransacao };
};

// APAGAR (DELETE) - Remove uma linha pelo ID
const deletar = async (idParaApagar) => {
    const db = await inicializarBanco();
    // DELETE FROM apaga a linha WHERE (onde) o id for igual ao que passamos
    const resultado = await db.run('DELETE FROM transacoes WHERE id = ?', [idParaApagar]);
    
    // Se changes for maior que 0, significa que alguma linha foi apagada
    return resultado.changes > 0; 
};

// ATUALIZAR (PUT) - Modifica uma linha existente
const atualizar = async (idParaAtualizar, dados) => {
    const db = await inicializarBanco();
    const comandoSql = 'UPDATE transacoes SET descricao = ?, valor = ?, tipo = ? WHERE id = ?';
    const valores = [dados.descricao, dados.valor, dados.tipo, idParaAtualizar];
    
    const resultado = await db.run(comandoSql, valores);
    
    if (resultado.changes > 0) {
        return { id: idParaAtualizar, ...dados };
    }
    return null;
};

// Exportamos todas as funções
module.exports = { buscarTodas, adicionar, deletar, atualizar };