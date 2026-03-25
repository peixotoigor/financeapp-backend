const transacaoModel = require('../models/transacaoModel');

const getOverview = async (req, res) => {
    // Pegamos a palavra que o cliente enviou depois de '?tipo='
    const tipoDesejado = req.query.tipo;

    // Mandamos essa palavra para o nosso Model
    const financas = await transacaoModel.buscarTodas(tipoDesejado);
    
    res.json(financas);
};

// 2. SALVAR
const criarTransacao = async (req, res) => {
    // Define uma função assíncrona chamada "criarTransacao" que recebe os objetos
    // "req" (requisição do cliente) e "res" (resposta do servidor).

    const dadosRecebidos = req.body;
    // Extrai os dados enviados pelo cliente no corpo da requisição (JSON).

    if (!dadosRecebidos.descricao || !dadosRecebidos.valor) {
        // Verifica se os campos "descricao" e "valor" foram enviados.
        // Caso algum esteja ausente, retorna erro 400 (requisição inválida).
        return res.status(400).json({ erro: "Descrição e valor são obrigatórios!" });
    }

    if (typeof dadosRecebidos.valor !== 'number') {
        // Verifica se o campo "valor" é realmente um número.
        // Se não for, retorna erro 400 informando que precisa ser numérico.
        return res.status(400).json({ erro: "O valor precisa ser um número válido!" });
    }

    // --- INÍCIO DO CINTO DE SEGURANÇA ---
    try {
        // Bloco de segurança: tenta executar o código que pode gerar erro.
        // Aqui, tenta salvar a transação no banco de dados.

        const transacaoSalva = await transacaoModel.adicionar(dadosRecebidos);
        // Chama o método "adicionar" do modelo de transação para inserir os dados no banco.
        // Como é assíncrono, usa "await" para esperar a operação terminar.

        res.status(201).json(transacaoSalva);
        // Se deu certo, retorna status 201 (Criado) e os dados da transação salva.

    } catch (erro) {
        // Caso ocorra algum erro durante a operação no banco de dados,
        // o fluxo cai aqui dentro do "catch".

        console.error("Erro interno ao salvar transação:", erro);
        // Exibe no console do servidor o erro para facilitar o diagnóstico.

        res.status(500).json({ erro: "Desculpe, ocorreu um problema no nosso servidor ao salvar a transação." });
        // Retorna ao cliente status 500 (Erro Interno do Servidor) com uma mensagem amigável.
    }
    // --- FIM DO CINTO DE SEGURANÇA ---
};


// 3. APAGAR
const deletarTransacao = async (req, res) => {
    const id = parseInt(req.params.id);
    // Espera o banco apagar
    const apagouComSucesso = await transacaoModel.deletar(id);

    if (!apagouComSucesso) {
        return res.status(404).json({ erro: "Transação não encontrada!" });
    }
    res.status(200).json({ mensagem: "Transação apagada com sucesso!" });
};

// 4. ATUALIZAR
const atualizarTransacao = async (req, res) => {
    const id = parseInt(req.params.id);
    const novosDados = req.body;

    // Espera o banco atualizar
    const transacaoAtualizada = await transacaoModel.atualizar(id, novosDados);

    if (!transacaoAtualizada) {
        return res.status(404).json({ erro: "Transação não encontrada para atualizar!" });
    }
    res.status(200).json(transacaoAtualizada);
};

module.exports = { getOverview, criarTransacao, deletarTransacao, atualizarTransacao };