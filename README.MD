# O ÍNICIO
Inicialmente o primeiro arquivo criado foi o 'package.json'. É considerado o 'documento identitidade', ele vai anotar o nome do projeto e quais ferramentas usa.

No terminal rodar o comando:
```
npm init -y
```
Esse comando faz o trabalho pesado de criar o arquivo package.json automaticamente. 

Após isso, instalar a ferramenta Express (O Express é um framework web para Node.js. Usando para criar aplicações e APIS de forma rápida. Fornece estrutura mininom para criar servidores HTTP e rotas)
```
npm install express
```
A pasta 'node_modules' é criada. Nesta pasta são guardadas todas as bibliotecas/dependências que o próprio Express precisa para funcionar. *NUNCA MEXER NESTA PASTA MANUALMENTE*

Apos fazer isso criar as pastas:
```
mkdir config models controllers routes
```

E o arquivo serve.js
```
touch server.js
```
A pasta terá a seguinte estrututura
```plaintext
financeapp/
├── README.MD
├── package.json
├── package-lock.json
├── server.js               
├── config/                
├── controllers/           
├── models/                
├── routes/                
└── node_modules/           
```
server.js (O Gerente): É o arquivo principal, que fica solto na pasta do projeto. Ele liga o servidor, conecta tudo e avisa que o "restaurante está aberto para clientes".

config/ (As Chaves): Esta pasta guarda arquivos de configuração. É aqui que colocamos coisas como as senhas do sistema e o endereço para conectar ao nosso banco de dados.

models/ (Os Moldes): Aqui definimos o formato dos nossos dados. Por exemplo, se nosso sistema tem "Usuários", o model é o arquivo que diz: "Todo usuário é obrigado a ter um nome (texto) e uma idade (número)".

controllers/ (Os Chefs): Aqui fica a inteligência e a lógica do sistema. Se o sistema recebe um pedido para "criar um novo usuário", é o controller que vai verificar se a idade é maior que zero e mandar salvar no banco de dados.

routes/ (O Garçom/Cardápio): Esta pasta guarda os arquivos que definem os caminhos (URLs) do nosso sistema. Ela recebe o pedido que chega (ex: acessar meusite.com/usuarios) e direciona esse pedido para o controller certo trabalhar.

# TRABALHANDO COM O ARQUIVO SERVER.JS

Dentro do arquivo serve.js inserir o código:
```js
const express = require('express'); // Importa o Express
const app = express(); // Cria o servidor ocê vai configurar com rotas, middlewares e outras funcionalidades.
const PORT = 3000; // Define a porta onde o servidor vai rodar

// Tradutor de JSON
app.use(express.json()); // Converte o JSON em um objeto JavaScript. Esse middleware faz com que o servidor entenda requisições com corpo em JSON.



// Ligando o servidor
app.listen(PORT, () => {
  console.log(`Servidor de Finanças rodando na porta ${PORT} 🚀`); // O método app.listen inicia o servidor na porta definida. O segundo parâmetro é uma função de callback que roda quando o servidor está pronto.

Nesse caso, imprime no console a mensagem:
});
```
*OBS.:* Um middleware  é um software ou função que atua como camada intermediária entre aplicações, sistemas operacionais ou serviços. Ele traduz, conecta e gerencia dados entre diferentes componentes, funcionando como uma ponte.~

Para iniciar o servidor no terminal rodar o comando:
```js
node server.js
```

Se tudo deu certo, você verá a mensagem: Servidor de Finanças rodando na porta 3000 🚀. Seu backend está vivo!

Para fazer o primeiro teste:  
Abra o navegador de internet no seu computador e digite o seguinte endereço: http://localhost:3000

Ao acessar aquele endereço no navegador, você vai notar que a tela mostra um erro parecido com Cannot GET /. Isso acontece porque o nosso "restaurante" está de portas abertas, mas o cliente tentou fazer um pedido e não encontrou nenhum "cardápio" com as opções disponíveis. Nós precisamos criar as rotas.

# Criação da primeira rota

Como estamos trabalhando com um app de controle financeiro, uma primeira tela que seria interessante de criar é a tela onde o usuário irá ver a lista de todas as entradas e saídas. Assim nossa primeira rota, será direcionar para essa página.

Um caminho possível é:
```http
http://localhost:3000/overview
```

O caminho /overview (visão geral) faz todo o sentido para o painel principal do gerenciado. Agora é necessário configurar o  "garçom" (a pasta routes) para entender quando o cliente pede esse /overview e devolver uma resposta.

Acessar a pasta /routes e criar o arquivo 'overview.js'. Dentro do arquivo criado, colocar o código:

```js
// 1. Importamos o Express, require ('express') carrega o pacote do projeto, express.Router() cria um objeto que permite definir caminhos (/, /users, /produtos, etc.) e o que deve acontecer quando eles forem acessados)
const express = require('express');
const router = express.Router();

// 2. Definimos o que acontece quando o cliente acessa essa rota
router.get('/', (req, res) => {
  // Por enquanto, vamos apenas devolver uma mensagem de texto no formato JSON
  res.json({ mensagem: "Aqui vai aparecer a sua lista de finanças!" });
});
// 

// 3. Exportamos essa rota para que o "gerente" (server.js) possa usá-la
module.exports = router;
```

Uma explicação mais detalhada do código:

* outer.get('/', ...) define o que acontece quando o cliente acessa a rota principal (/) desse conjunto de rotas.

  * O primeiro parâmetro '/' significa que estamos tratando o caminho raiz dessa rota.

* (req, res) => { ... } é uma função que recebe:
  * req → o objeto da requisição (informações que o cliente enviou).

  * res → o objeto da resposta (o que o servidor vai devolver).

* Dentro da função, usamos res.json(...) para enviar uma resposta em formato JSON. 
O JSON enviado contém uma chave mensagem com o texto "Aqui vai aparecer a sua lista de finanças!"

A última linha exporta o objeto 'router' para que possa ser usado em outro arquivo, normalmente o server.js.

Agora é preciso avisar o 'gerente' sobre a nova rota. O arquivo 'overview.js' está pronto, mas o 'server.js' ainda não sabe que ele existe.

Para conectá-los, abrir novamente o arquivo 'server.js' e adicionar as linhas: 

```js
const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// --- ADICIONE ESTAS DUAS LINHAS ---
const overviewRoutes = require('./routes/overview');
app.use('/overview', overviewRoutes);
// ----------------------------------

app.listen(PORT, () => {
  console.log(`Servidor de Finanças rodando na porta ${PORT} 🚀`);
});
```
Caso estiver com o servidor ativo sem essa alteração rodar no terminar:
```
Ctrl + C
```
Para parar o processo atual e rodar:
```
node server.js
```

E acessar
```htttp
http://localhost:3000/overview 
```
você verá a nossa mensagem aparecer na tela!

Até o momento, foi criado um arquivo de rota específico para o '/overview' e foi utilizado o método 'get'  para enviar uma manesagem de resposta. Depois, conectamos essa rota no arquivo principal 'server.js'.

Lembre-se que o usuário apenas queria ler os dados, para isso utilizamos o método 'router.get'.

E o que é preciso fazer, quando o usuário enviar dados para o servidor? Para isso usa-se o método 'POST'.

Sempre que  for criar uma nova entrada financeira (ex: uma compra no mercado), o aplicativo vai usar o método POST. Quando quiser apenas ler a lista, usará o GET.

Até o momento, 'server.js' (o gerente) e 'routes/overview.js' (garçom/cardápio) estão funcionando. Mas a rota, está fazendo o trabalho de responder ao cliente diretamente. Dentro do arquivo 'routes/overview.js', o método (res.json(...)) faz isso. Essa lógica não deve estar aí, pois é trabalho do 'chef de cozinha'.

# O primeiro controler

Para manter  projeto organizado à medida que ele cresce, a rota (o garçom) deve apenas receber o pedido e repassar para o Controller (o chef) preparar a resposta. Vamos fazer essa separação.

Para fazer a separação, ir até a pasta '/controllers' e criar um arquivo com o nome "overviewControoler.js' e colar o código abaixo:
```js
// Criamos uma função que vai lidar com o pedido de "listar a visão geral"
const getOverview = (req, res) => {
    // No futuro, aqui nós vamos buscar os dados reais no Banco de Dados.
    // Por enquanto, vamos devolver dados fictícios (famoso "mock").
    
    const financas = [
        { id: 1, descricao: "Salário", valor: 5000, tipo: "entrada" },
        { id: 2, descricao: "Supermercado", valor: 800, tipo: "saida" },
        { id: 3, descricao: "Conta de Luz", valor: 150, tipo: "saida" }
    ];

    // O "chef" devolve o prato pronto (os dados) para o cliente
    res.json(financas);
};

// Exportamos a função para que a rota possa usá-la
module.exports = {
    getOverview
};
```

Essa função vai lidar como pedido de 'listar a visão geral', podemos pensar que vai ser a página inicial. Como ainda não tem banco de dados, a ideia é devolver dados fictícios.

Uma explição da função: Primeiro, é criada uma função chamada getOverview, que recebe dois parâmetros: req (a requisição do cliente) e res (a resposta que o servidor vai devolver). Essa função é responsável por lidar com o pedido de listar a visão geral das finanças. Dentro dela, há um comentário indicando que, futuramente, os dados virão de um banco de dados real. Mas, por enquanto, são usados dados fictícios — o famoso mock. Para isso, é declarado um array chamado financas, que contém três objetos, cada um representando uma transação financeira: um salário como entrada de dinheiro, uma compra no supermercado como saída, e uma conta de luz também como saída. Cada objeto tem um identificador (id), uma descrição (descricao), o valor (valor) e o tipo (tipo), que indica se é entrada ou saída.

Depois de definir esses dados, a função usa res.json(financas) para devolver o array inteiro em formato JSON ao cliente. Isso significa que, quando alguém acessar essa rota, receberá uma resposta estruturada com essas informações, como se fosse um prato pronto servido pelo “chef” da aplicação. Por fim, a função é exportada com module.exports = { getOverview }, permitindo que outros arquivos — como o de rotas — possam importar e usar essa lógica. Assim, quando o servidor receber uma requisição para a rota /overview, ele chamará essa função e entregará os dados simulados ao cliente.

Agora é preciso que voltar ao arquivo 'routes/overview.js' e dizer para ele usar o 'chef' em vez de responder diretamente. Altere o código para:

```js
const express = require('express');
const router = express.Router();

// 1. Importamos o nosso controller
const overviewController = require('../controllers/overviewController');

// 2. Quando o cliente fizer um GET no '/', chamamos a função do controller
router.get('/', overviewController.getOverview);

module.exports = router;
```

*OBS.: (Nota: O ../ no caminho serve para "voltar uma pasta" para trás, sair da pasta routes, e então entrar na pasta controllers).*

Caso estiver com o servidor ativo sem essa alteração rodar no terminar:
```
Ctrl + C
```
Para parar o processo atual e rodar:
```
node server.js
```

E acessar
```htttp
http://localhost:3000/overview 
```

Note que a lista aparecerá!


Até agora retiramos a função de responder ao cliente de dentro do arquivo de Rota e a movemos para um arquivo de Controller. Isso mantém o código limpo: a Rota só aponta o caminho, e o Controller executa o trabalho pesado.

Caso essa separação não for feita, a manutenção para encontrar bugs ou adicionar recursos novos fica complicada!


# Implementação do Model

O model é a única parte do código que deve ter permissão para gerenciar os dados. O Controller (chef) não pode trabalhar com os dados, ele deve pedir ao Model.

Para isso acesse a pasta '/models' e crie o arquivo chamado 'transacaoModel.js'

*OBS.: É comum usarmos o singular para Models, pois ele representa o molde de "uma" transação*

Acesse o arquivo 'transacaoModel.js' e cole o códgio:
```js
// Nosso "banco de dados" temporário em memória
let transacoes = [
    { id: 1, descricao: "Salário", valor: 5000, tipo: "entrada" },
    { id: 2, descricao: "Supermercado", valor: 800, tipo: "saida" },
    { id: 3, descricao: "Conta de Luz", valor: 150, tipo: "saida" }
];

// Função exclusiva para buscar os dados
const buscarTodas = () => {
    return transacoes;
};

// Exportamos a função para que o Controller possa usá-la
module.exports = {
    buscarTodas
};
```
Esse código cria um “banco de dados” temporário em memória, representado por uma lista chamada transacoes, que contém alguns objetos simulando entradas e saídas financeiras. Cada objeto tem um identificador, uma descrição, um valor e o tipo da transação. Em seguida, é definida uma função chamada buscarTodas, que simplesmente retorna essa lista inteira quando chamada. Por fim, essa função é exportada com module.exports, permitindo que outros arquivos — como um Controller — possam utilizá-la para acessar todas as transações disponíveis. Em resumo: o código guarda dados fictícios de finanças, cria uma função para recuperá-los e disponibiliza essa função para ser usada em outras partes da aplicação.

````md
````
### Declaração da Função

```js
const buscarTodas = () => {
```

* `const` → cria uma constante chamada `buscarTodas`.
* `() => {}` → é a sintaxe de uma *arrow function* (função moderna no JavaScript).
* Os parênteses `()` estão vazios, mostrando que a função não recebe parâmetros.
* `=> { ... }` → é a forma moderna de escrever funções em JavaScript.

---

### Corpo da Função

```js
return transacoes;
```

* A palavra-chave `return` devolve um valor quando a função é chamada.
* Nesse caso, o valor retornado é a variável `transacoes`, que contém todas as transações financeiras guardadas em memória.

👉 Ou seja, ao chamar `buscarTodas()`, recebemos o array completo com todas as transações.

---
Agora, voltamos no arquivo controllers/overviewController.js. Vamos limpá-lo e dizer ao Chef para pedir os dados à despensa (Model). Substitua o código do Controller por este:

```js
// 1. Importamos o nosso Model
const transacaoModel = require('../models/transacaoModel');

const getOverview = (req, res) => {
    // 2. O Chef pede os dados para o Model
    const financas = transacaoModel.buscarTodas();

    // 3. O Chef entrega o prato pronto para o cliente
    res.json(financas);
};

module.exports = {
    getOverview
};
```

O fluxo agora é: O cliente acessa a Rota ➡️ A Rota chama o Controller ➡️ O Controller pede os dados ao Model ➡️ O Model devolve os dados ao Controller ➡️ O Controller responde ao cliente.

Até o momento foi criada a camada Model (transacaoModel.js) para isolar a responsabilidade de lidar com os dados. Retiramos os dados que estavam misturados no Controller e fizemos o Controller consumir esses dados através do Model.

*ATENÇÃO: QUALQUER FUNCIONALIDADE DEVE SER CRIADA EM MODELS*

# ADICIONANDO UMA NOVA TRANSAÇÃO FINANCEIRA

Para adiconar uma nova transação, usaremos o método 'POST' e faremos o caminho inverso: atualizaremos primeiro o Model, depois o Controller e, por fim, a Rota.

Para criar a funcionalidade, abrir o arquivo 'models/transaçãoModel.js' e colar o código:

```js
let transacoes = [
    { id: 1, descricao: "Salário", valor: 5000, tipo: "entrada" },
    { id: 2, descricao: "Supermercado", valor: 800, tipo: "saida" },
    { id: 3, descricao: "Conta de Luz", valor: 150, tipo: "saida" }
];

const buscarTodas = () => {
    return transacoes;
};

// NOVA FUNÇÃO: Adiciona um novo item na lista
const adicionar = (novaTransacao) => {
    // Descobrimos qual será o ID do novo item (pegamos o tamanho da lista + 1)
    novaTransacao.id = transacoes.length + 1;
    
    // Empurramos (push) o novo item para dentro da nossa lista
    transacoes.push(novaTransacao);
    
    // Retornamos a transação salva para confirmar que deu certo
    return novaTransacao;
};

// Não esqueça de exportar a nova função!
module.exports = {
    buscarTodas,
    adicionar
};
```

Agora é necessario criar a lógica no Controlle. Precisamos criar a função do "chef" que vai receber os dados de compra, verificar e mandar o Model salvar. Para isso acesse 'controller'/overviewCOntrolloer.js' e cole o código:

```js
const transacaoModel = require('../models/transacaoModel');

const getOverview = (req, res) => {
    const financas = transacaoModel.buscarTodas();
    res.json(financas);
};

// NOVA FUNÇÃO: Lida com a criação de uma transação
const criarTransacao = (req, res) => {
    // Lembra do 'req'? Ele traz o pedido do cliente. 
    // O 'body' é o "corpo" da mensagem, onde vêm os dados da transação.
    const dadosRecebidos = req.body;

    // O Controller manda o Model salvar os dados
    const transacaoSalva = transacaoModel.adicionar(dadosRecebidos);

    // O Controller responde ao cliente com status 201 (Criado com Sucesso) e os dados
    res.status(201).json(transacaoSalva);
};

// Exportamos a nova função
module.exports = {
    getOverview,
    criarTransacao
};
```

Agora é necessário criar a rota POST. Para isso abrir o arquivo 'routes/overview.js'. O 'garçom' agora também aceita pedidos do tipo POST para salvar coisas

```js
const express = require('express');
const router = express.Router();
const overviewController = require('../controllers/overviewController');

// Rota GET: para LER os dados
router.get('/', overviewController.getOverview);

// NOVA ROTA POST: para ENVIAR e SALVAR dados
router.post('/', overviewController.criarTransacao);

module.exports = router;

```
Como os navegadores de internet (Chrome, Edge) só fazem requisições do tipo GET quando você digita um endereço, não conseguimos testar o POST por lá. Mas como você está usando o WSL, temos uma ferramenta nativa de terminal poderosa chamada curl.

1. Pare o servidor no terminal (se estiver rodando) com Ctrl + C e inicie de novo com node server.js.

2. Abra uma nova aba ou janela do terminal WSL (para deixar o servidor rodando na primeira).

3. Copie o comando abaixo, cole nessa nova aba do terminal e aperte Enter:

```Bash
curl -X POST http://localhost:3000/overview \
-H "Content-Type: application/json" \
-d '{"descricao": "Pizza", "valor": 50, "tipo": "saida"}'
``` 
Esse comando simula um aplicativo enviando um pacote JSON com a compra de uma Pizza.

Entendendo o conceito de req.body

É super normal essa parte gerar dúvida! O conceito de `body` (que significa "corpo" em inglês) é um dos pilares de como a internet funciona. Não precisamos ter pressa, vamos desconstruir isso antes de avançar.

Para entender o `req.body`, pense em como funciona o envio de uma **encomenda pelos Correios**.

### 1. A Anatomia de um Pedido (A Encomenda) 📦

Quando o cliente (o aplicativo do celular ou o terminal com aquele comando `curl`) faz um pedido para o nosso servidor, ele não manda apenas a informação crua. Ele manda um "pacote" completo, que chamamos de **Requisição** (o nosso famoso `req`).

Esse pacote é dividido em duas partes principais:

* **O Envelope (Cabeçalhos / Headers):** Tem as informações de envio. Para onde vai? (a URL `/overview`). Qual o carimbo? De onde veio? Que tipo de pacote é esse? (no nosso caso, avisamos que era um pacote do tipo JSON). 
* **O Conteúdo da Caixa (O Corpo / Body):** É o produto real que você comprou. É a informação valiosa que o servidor precisa processar. 



### 2. Como o Express lê essa caixa 🔍

Quando nós escrevemos `const dadosRecebidos = req.body;` lá no nosso Controller, nós estamos dizendo ao nosso "chef": 

> *"Chef, pegue o pacote da requisição (`req`), abra a caixa e pegue tudo o que está dentro do corpo dela (`body`). Guarde isso na variável `dadosRecebidos`."*

No comando que rodamos no terminal, a parte que representava o conteúdo da nossa caixa era exatamente esta:
`{"descricao": "Pizza", "valor": 50, "tipo": "saida"}`

### 3. O papel do Tradutor (Por que usamos `express.json`) 🧠

Lembra que lá no início, no arquivo `server.js`, nós colocamos uma linha de código `app.use(express.json());`? 

A internet transporta as coisas como texto puro. Se não tivéssemos essa linha, o nosso servidor olharia para o `req.body` e veria apenas um amontoado de letras confusas. Essa linha é o "abridor de caixas": ela pega aquele texto que chegou no "corpo" da mensagem e transforma magicamente em um objeto JavaScript organizado, para que o nosso Controller possa usar informações específicas, como `req.body.valor` (que resultaria em 50).

---

**Resumo da Seção:** O `req` é o pacote inteiro enviado pelo cliente. O `body` é a parte de dentro desse pacote, onde ficam guardados os dados reais que queremos salvar ou processar (como os detalhes da compra da pizza).


*OBS.:A informação que chega no req.body é enviada pelo cliente (o mundo exterior).*

Cliente  ➡️ Envia o pacote (req.body) ➡️ Nosso Servidor ➡️ Guarda no ➡️ Banco de Dados (Model).

# VALIDAÇÃO DOS DADOS RECEBIDOS

No mundo real, nós nunca podemos confiar cegamente nos dados que o cliente envia. Alguém pode tentar salvar uma transação financeira onde o "valor" é a palavra "abacaxi" em vez de um número, ou tentar enviar uma transação sem descrição. Se deixarmos isso passar, nosso banco de dados vai virar uma bagunça e o sistema vai quebrar.

Nessa parte, vamos ensinar o nosso Controller a barrar pedidos errados.

Para isso vamos atualizar o Controller com a validação, abrindo o arquivo 'controllers/overviewController.js' e modificar a  função 'criarTransacao' para incluir a segurança. Substitua o código atual por: 

```js
const transacaoModel = require('../models/transacaoModel');

const getOverview = (req, res) => {
    const financas = transacaoModel.buscarTodas();
    res.json(financas);
};

const criarTransacao = (req, res) => {
    const dadosRecebidos = req.body;

    // --- INÍCIO DA VALIDAÇÃO ---
    // 1. Verificamos se a pessoa esqueceu de mandar a descrição ou o valor
    if (!dadosRecebidos.descricao || !dadosRecebidos.valor) {
        // Se faltou algo, respondemos com status 400 (Bad Request / Pedido Ruim)
        // O "return" faz o código parar aqui e não continua para salvar.
        return res.status(400).json({ erro: "Descrição e valor são obrigatórios!" });
    }

    // 2. Verificamos se o valor enviado é realmente um número
    if (typeof dadosRecebidos.valor !== 'number') {
        return res.status(400).json({ erro: "O valor precisa ser um número válido!" });
    }
    // --- FIM DA VALIDAÇÃO ---

    // Se passou pelas validações acima, o código continua e salva no banco
    const transacaoSalva = transacaoModel.adicionar(dadosRecebidos);

    // Respondemos com sucesso (201)
    res.status(201).json(transacaoSalva);
};

// Exportamos a nova função
module.exports = {
    getOverview,
    criarTransacao
};
```
Testar a validação:

```Bash
curl -X POST http://localhost:3000/overview \
-H "Content-Type: application/json" \
-d '{"descricao": "Pizza", "tipo": "saida"}'
```

Se você apertar Enter, o servidor não vai salvar a pizza. Ele vai te devolver exatamente a mensagem de erro que programamos: {"erro":"Descrição e valor são obrigatórios!"}. A nossa despensa está protegida!

Antes de mandar o Model salvar qualquer coisa, nós inspecionamos o req.body com comandos if. Se algo estiver errado, nós bloqueamos a operação usando um return e devolvemos um erro (status 400) para quem enviou o pacote.

*OBS.: Mas na internet, o status 201 é exclusivo para quando algo novo é criado. O status padrão, o "o-bom-e-velho Tudo OK" que o Express manda automaticamente quando você apenas acessa um site e ele carrega com sucesso, é o 200 (OK)*

Agora que já sabemos ler (GET) e criar (POST), vamos para a terceira operação essencial do nosso Gerenciador de Finanças: Apagar (DELETE) uma transação que registramos por engano.

Para apagar algo, o nosso servidor precisa saber exatamente o que apagar.Nós fazemos isso enviando o ID da transação junto com a URL (o caminho). Por exemplo, se quisermos apagar a conta de luz (que tem o ID 3), o cliente vai chamar a rota /overview/3.

Vamos implementar isso seguindo a nossa arquitetura limpa: primeiro a despensa (Model), depois o chef (Controller) e, por fim, o garçom (Rota).

Para ensinar o Model a apagar, abrimos o arquvio 'models/transacaoModel.js' e criamos uma função que procura o item pelo ID e remove da lista. Adicone o código abaixo no final do arquivo e antes de module.exports e não se esqueça de atualizar o module.exports para incluir a nova função!

```js
// ... (código anterior do model continua aqui) ...

// NOVA FUNÇÃO: Remove um item da lista pelo ID
const deletar = (idParaApagar) => {
    // 1. Procuramos se a transação existe na nossa lista
    const index = transacoes.findIndex(transacao => transacao.id === idParaApagar);

    // Se o index for -1, significa que o JavaScript não encontrou o item
    if (index === -1) {
        return false; // Retorna falso indicando que não achou
    }

    // 2. Se achou, nós "cortamos" (splice) 1 item da lista a partir daquela posição
    transacoes.splice(index, 1);
    
    return true; // Retorna verdadeiro indicando que apagou com sucesso
};

// ATUALIZE A EXPORTAÇÃO PARA INCLUIR A NOVA FUNÇÃO
module.exports = {
    buscarTodas,
    adicionar,
    deletar // <- Adicionamos aqui!
};
```

Agora é preciso criar a logica no Controllers. para isso abrimos o arquivo  'controllers/overviewController.js'. O nosso chef precisa ler aquele número "3" que veio na URL (/overview/3) e pedir para o Model apagar. Adicione esta função no final do arquivo e atualize o module.exports:

```js
// ... (código anterior do controller continua aqui) ...

// NOVA FUNÇÃO: Lida com a exclusão de uma transação
const deletarTransacao = (req, res) => {
    // Quando passamos um dado na URL, ele não vem no 'body' (corpo). 
    // Ele vem nos 'params' (parâmetros da rota).
    // O parseInt() converte o texto da URL em um número matemático de verdade.
    const id = parseInt(req.params.id);

    // O Controller manda o Model tentar apagar
    const apagouComSucesso = transacaoModel.deletar(id);

    if (!apagouComSucesso) {
        // Se o Model devolveu falso (não achou o ID), devolvemos o erro 404 (Not Found / Não Encontrado)
        return res.status(404).json({ erro: "Transação não encontrada!" });
    }

    // Se deu certo, respondemos com status 200 (OK) e uma mensagem
    res.status(200).json({ mensagem: "Transação apagada com sucesso!" });
};

// ATUALIZE A EXPORTAÇÃO
module.exports = {
    getOverview,
    criarTransacao,
    deletarTransacao // <- Adicionamos aqui!
};
```

Por fim precisamos criar a rota com parâmetro, para isso  abrimos o arquivo 'routes/overview.js' para avisar ao garçom que ele agora aceita pedidos do tipo DELETE, e que esse pedido virá com um número no final.
```js
const express = require('express');
const router = express.Router();
const overviewController = require('../controllers/overviewController');

// Rota GET: para LER
router.get('/', overviewController.getOverview);

// Rota POST: para SALVAR
router.post('/', overviewController.criarTransacao);

// NOVA ROTA DELETE: O ':id' avisa ao Express que o que vier depois da barra é uma variável
router.delete('/:id', overviewController.deletarTransacao);

module.exports = router;
```
Para testar a função, reinicie o servidor (Ctrl + C, depois node server.js). Na outra aba do terminal, vamos tentar apagar o "Supermercado", que é o ID 2:

```Bash
curl -X DELETE http://localhost:3000/overview/2
```

Se tudo der certo, você verá a mensagem {"mensagem":"Transação apagada com sucesso!"}. Se você for no navegador e recarregar a página http://localhost:3000/overview, vai ver que o supermercado sumiu da lista!

Para fechar com chave de ouro as operações básicas de qualquer sistema no mundo (que chamamos de CRUD: Create, Read, Update, Delete), vamos implementar essa atualização usando o método PUT.

Agora vamos aprender a atualizar um dado. Para isso vamos ensinar o Model a atualizar. Abrir o arquivo 'models/transacaoModels.js'  e adiconar a função de atualização no final:
```js
// NOVA FUNÇÃO: Atualiza um item existente
const atualizar = (idParaAtualizar, dadosAtualizados) => {
    const index = transacoes.findIndex(transacao => transacao.id === idParaAtualizar);

    if (index === -1) {
        return null; // Não achou o item
    }

    // Se achou, nós substituímos os dados antigos pelos novos, 
    // mas garantimos que o ID continue sendo o mesmo de antes.
    transacoes[index] = { id: idParaAtualizar, ...dadosAtualizados };
    
    return transacoes[index]; // Retorna o item atualizado
};

// ATUALIZE A EXPORTAÇÃO
module.exports = {
    buscarTodas,
    adicionar,
    deletar,
    atualizar // <- Adicionamos aqui!
};

```

Uma vez feito isso é preciso criar a lógica de implementação dessa função em Controllers. Para isso acessar 'controller/overviewController.js'  e criar a função que vai juntar o params(O ID) com o body (os novos dados)
```js
// NOVA FUNÇÃO: Lida com a atualização
const atualizarTransacao = (req, res) => {
    const id = parseInt(req.params.id); // Quem vamos atualizar? (vem da URL)
    const novosDados = req.body;        // Quais são as novidades? (vem do pacote)

    const transacaoAtualizada = transacaoModel.atualizar(id, novosDados);

    if (!transacaoAtualizada) {
        return res.status(404).json({ erro: "Transação não encontrada para atualizar!" });
    }

    res.status(200).json(transacaoAtualizada);
};

// ATUALIZE A EXPORTAÇÃO
module.exports = {
    getOverview,
    criarTransacao,
    deletarTransacao,
    atualizarTransacao // <- Adicionamos aqui!
};
```

Agora é preciso criar a rota com parâmetro, para isso  abrimos o arquivo 'routes/overview.js' para avisar ao garçom que ele agora aceita pedidos do tipo PUT, e que esse pedido virá com um número no final.
```js
// Rota PUT: para ATUALIZAR (precisa do ID na URL para saber quem atualizar)
router.put('/:id', overviewController.atualizarTransacao);
```

Reinicie o servidor (node server.js). Vamos atualizar a "Conta de Luz" (ID 3), que era 150, para 180. No outro terminal, rode:

```Bash
curl -X PUT http://localhost:3000/overview/3 \
-H "Content-Type: application/json" \
-d '{"descricao": "Conta de Luz (Bandeira Vermelha)", "valor": 180, "tipo": "saida"}'
```
O terminal vai te devolver a conta de luz atualizada!

O método PUT é usado para atualizar dados. Ele é especial porque combina o req.params (para identificar o alvo na URL) com o req.body (para receber os novos dados a serem salvos), completando o ciclo de operações fundamentais de um backend.

Parabéns! Você acaba de construir a base arquitetural completa de um backend profissional (Rotas, Controllers e Models). Você já consegue Criar (POST), Ler (GET), Atualizar (PUT) e Apagar (DELETE). Isso é o famoso CRUD.

# O BANCO DE DADOS

Até agora todos os dados estão salvos na memória RAM do computador, se o servidor for desligado qualquer alteração feita não será salva. Quando o servidor é desligado, a memória é limpa. e tudo desaparece.

Existem muitos tipos de bancos de dados no mercado (PostgreSQL, MySQL, MongoDB), mas para quem está aprendendo e desenvolvendo projetos iniciais, existe uma ferramenta perfeita chamada SQLite.

Se fôssemos implementar isso, a única parte do nosso projeto que precisaria ser reescrita seria o nosso Model (a despensa). A Rota (garçom) e o Controller (chef) continuariam trabalhando exatamente do mesmo jeito, pois eles não se importam onde a comida está guardada, desde que o Model a entregue quando solicitad

## CRIAÇÃO DO BANDO DE DADOS

Para a criação do banco de dados, vamos instalar as dependências no SQLite:

```bash
npm install sqlite3 sqlite
```
Nós vamos instalar dois pacotes: o sqlite3 (o motor do banco de dados) e o sqlite (uma ferramenta que facilita a escrita do código).

Em um banco de dados, nós guardamos as informações dentro de Tabelas. Precisamos criar um arquivo que, toda vez que o servidor ligar, verifique: "O arquivo do banco de dados já existe? A tabela de finanças já existe? Se não, crie agora."

  1. Criar o arquivo de configuração: abrir a pasta 'config/' e criar o arquivo 'database.js'

  2. Escrever o código de conexão: abrir o arquivo 'config/database.js' e colar o código:

  ```js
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
```
  Explicando a mágica (O SQL): Dentro do comando db.exec, nós usamos a linguagem universal de banco de dados, o SQL.

  * CREATE TABLE IF NOT EXISTS transacoes: Cria a "planilha" chamada transacoes se ela ainda não existir.

  * id INTEGER PRIMARY KEY AUTOINCREMENT: Cria uma coluna de ID que é um número inteiro e que se preenche sozinha (1, 2, 3...), ou seja, nunca mais precisaremos calcular o ID manualmente!

  * TEXT e REAL: Avisam que a descrição e o tipo são textos, e o valor é um número real (que aceita casas decimais, como 50.50).

  3. Ligando o Banco ao nosso Gerente: Agora precisamos dizer ao nosso server.js para rodar essa configuração logo que ele acordar, antes de abrir as portas para os clientes.

      * Passo 1: Atualizar o server.js
Abra o seu arquivo server.js na raiz do projeto e modifique a parte final dele para que ele chame o banco de dados. Ele deve ficar assim:
```js
  const express = require('express');
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const overviewRoutes = require('./routes/overview');
  app.use('/overview', overviewRoutes);

  // --- NOVA PARTE: Importamos e ligamos o banco antes de iniciar o servidor ---
  const inicializarBanco = require('./config/database');

  // Executamos a função que criamos
  inicializarBanco().then(() => {
    // Só ligamos o servidor DEPOIS que o banco avisar que está pronto
    app.listen(PORT, () => {
        console.log(`Servidor de Finanças rodando na porta ${PORT} 🚀`);
    });
  }).catch((erro) => {
    console.log("Erro ao ligar o banco de dados:", erro);
  });

  ```

Passo 2: Vá no terminal do WSL e ligue o servidor novamente:
```bash
node server.js
```
Se tudo estiver correto, você verá duas mensagens:
    Banco de dados conectado e tabela pronta! 🗃️
    Servidor de Finanças rodando na porta 3000 🚀

E se você olhar na aba de arquivos do seu VS Code, vai notar que apareceu um arquivo novo chamado banco.db solto na sua pasta principal. Esse é o seu banco de dados real!

Agora é necessário que o Models se comunique com SQL. O processo de escrita e leitura demora um pouco para ser feito, dessa forma é necessário ensinar o código a esperar o banco terminar terminar o trabalho antes de continuar. 

Duas palavras chave do JavaScript fazem essa função:
  * _async_: avisa que a função tem tarefas demoradas
  * _await_: manda o código pausar e esperar a tarefa terminar

Para atualizar o arquivo do Models, acessar o arquivo "models/transacaoModel.js' e apagar tudo que tem lá e colar o novo código:
```js
// 1. Importamos o nosso arquivo de configuração do banco
const inicializarBanco = require('../config/database');

// LER (GET) - Traz todas as linhas da tabela
const buscarTodas = async () => {
    const db = await inicializarBanco(); // Espera o banco conectar
    // SELECT * significa "Selecione todas as colunas" FROM "da tabela transacoes"
    const transacoes = await db.all('SELECT * FROM transacoes'); 
    return transacoes;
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
```

Como a nossa despensa (Model) agora leva um tempinho para buscar os dados no banco, o nosso Chef (Controller) não pode mais entregar o prato vazio para o cliente enquanto a comida não chega. Ele também precisa aprender a usar o async/await. Para isso é preciso atualizar o arquivo do Controller.

Abra 'controllers/overviewController.js' adicionar a palavra async na frente de cada função e await toda vez que chamarmos o Model.

```js
const transacaoModel = require('../models/transacaoModel');

// 1. LER: Adicionamos 'async' aqui
const getOverview = async (req, res) => {
    // Adicionamos 'await' aqui para o chef esperar a despensa responder
    const financas = await transacaoModel.buscarTodas();
    res.json(financas);
};

// 2. SALVAR
const criarTransacao = async (req, res) => {
    const dadosRecebidos = req.body;

    // (Nossas validações continuam iguais)
    if (!dadosRecebidos.descricao || !dadosRecebidos.valor) {
        return res.status(400).json({ erro: "Descrição e valor são obrigatórios!" });
    }
    if (typeof dadosRecebidos.valor !== 'number') {
        return res.status(400).json({ erro: "O valor precisa ser um número válido!" });
    }

    // Espera o banco salvar
    const transacaoSalva = await transacaoModel.adicionar(dadosRecebidos);
    res.status(201).json(transacaoSalva);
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
```

## TESTANDO A CONEXÃO COM O BD
Excelente ideia! Dar um passo para trás e consolidar o que já construímos é a atitude de um bom engenheiro de software. Antes de adicionarmos peças novas como o Middleware, vamos "brincar" com a nossa API usando as quatro operações do CRUD na prática.

Para testar, você vai precisar do seu servidor rodando. Abra o terminal do WSL na pasta do projeto e digite `node server.js`. Depois, abra **uma segunda aba** no terminal do WSL para digitarmos os comandos `curl` que vão simular o nosso aplicativo (o frontend).

Vamos simular o dia a dia do seu Gerenciador de Finanças:

### 1. C de Create (Criando dados com POST) 📥

Vamos registrar duas movimentações financeiras no nosso banco de dados: uma entrada (salário) e uma saída (uma compra).

No seu terminal livre, copie e cole o comando abaixo e aperte Enter para registrar o seu salário:

```bash
curl -X POST http://localhost:3000/overview \
-H "Content-Type: application/json" \
-d '{"descricao": "Salário de Professor", "valor": 4500, "tipo": "entrada"}'
```
*O servidor deve responder com os dados salvos e o `id: 1`.*

Agora, vamos registrar uma despesa. Digite este segundo comando para registrar a compra de um calçado:

```bash
curl -X POST http://localhost:3000/overview \
-H "Content-Type: application/json" \
-d '{"descricao": "Tênis Puma X-Ray 2 Square", "valor": 350, "tipo": "saida"}'
```
*O servidor deve responder com os dados salvos e o `id: 2`.*

### 2. R de Read (Lendo os dados com GET) 📖

Agora que temos dados reais no nosso banco SQLite, vamos ver a lista completa. Você pode fazer isso de duas formas:

**Opção 1 (Pelo Navegador):**
Abra o Chrome ou Edge e acesse: `http://localhost:3000/overview`. Você verá a lista em formato de texto na tela.

**Opção 2 (Pelo Terminal WSL):**
O padrão do comando `curl` (quando não colocamos o `-X POST`) é fazer um `GET`. Digite:
```bash
curl http://localhost:3000/overview
```
*O terminal vai cuspir a lista completa com o salário e o tênis que acabamos de adicionar.*

### 3. U de Update (Atualizando dados com PUT) 🔄

Digamos que você olhou a nota fiscal e percebeu que digitou o valor do tênis errado. Custou 380, e não 350. Precisamos corrigir o item que tem o `id: 2`. 

Observe que no comando abaixo nós colocamos o `/2` na URL para avisar *quem* vamos alterar, e mandamos o pacote com os dados corrigidos:

```bash
curl -X PUT http://localhost:3000/overview/2 \
-H "Content-Type: application/json" \
-d '{"descricao": "Tênis Puma X-Ray 2 Square", "valor": 380, "tipo": "saida"}'
```
*O servidor vai responder com os dados atualizados mostrando o novo valor.*

### 4. D de Delete (Apagando dados com DELETE) 🗑️

Para testar a exclusão, vamos criar uma despesa de teste rapidinho, como se fosse um erro de digitação:

```bash
curl -X POST http://localhost:3000/overview \
-H "Content-Type: application/json" \
-d '{"descricao": "Compra Teste Errada", "valor": 999, "tipo": "saida"}'
```
*Ele vai criar essa transação com o `id: 3`.*

Agora, vamos apagar essa transação errada usando o método `DELETE` e passando o `/3` na URL:

```bash
curl -X DELETE http://localhost:3000/overview/3
```
*O servidor vai responder: `{"mensagem":"Transação apagada com sucesso!"}`.*

---
**Resumo da Seção:** O CRUD é a base de quase todos os sistemas do mundo. Usamos o **POST** para inserir novos registros, o **GET** para listar o que está no banco, o **PUT** apontando um ID para corrigir uma informação, e o **DELETE** apontando um ID para remover uma linha da nossa tabela.


# O conceito de middlewares

No nosso "restaurante", o pedido do cliente entra pela porta (Rota) e vai direto para o Chef (Controller). Mas, em sistemas reais, nós precisamos de etapas no meio do caminho.

Precisamos de alguém que olhe a identidade do cliente para ver se ele tem permissão para entrar (Autenticação), ou de uma "câmera de segurança" que anote a hora exata que cada pedido foi feito. Essas funções que ficam "no meio" (middle) do caminho são chamadas de Middlewares.

Vamos criar o nosso próprio Middleware: um "Anotador de Logs" que registra no terminal a hora e qual rota o cliente tentou acessar, antes mesmo do Controller saber que o cliente chegou. Para isso vamos fazer os passos:

1. Criando o middleware: abrir 'server.js  e adicionar uma função nova depois 'app.use(express.json())' e antes das nossas rotas.

```js
const express = require('express');
const app = express();
const PORT = 3000;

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
```

Testando o middleware: Pare o seu servidor no terminal (Ctrl + C) e ligue novamente (node server.js).
Agora, vá no seu navegador e acesse http://localhost:3000/overview algumas vezes. Depois, tente acessar uma rota que nem existe, como http://localhost:3000/teste

Middlewares são funções que interceptam o pedido do cliente antes dele chegar à rota final ou ao Controller. Eles são usados para traduzir dados, registrar logs, verificar senhas, etc. Eles sempre recebem a instrução next, que serve para passar o bastão para a próxima etapa do código.

## Criação de filtros

Filtros servem para, geralmente realizar ações específicas que um usuário requer. Por exemplo, mostrar apenas os itens de entrada. 

Para isso é preciso ensinar a Rota de leitura GET a aceitar filtros. s. Na internet, nós fazemos isso usando o ponto de interrogação ? no final da URL. Isso é chamado de Query Parameter (Parâmetro de Busca).

Exemplo: http://localhost:3000/overview?tipo=entrada

1. Ensinar o Model a filtrar: abrir o arquivo 'models/transacaoModel.js'  e modificar a função 'buscarTodas' para que aceite um filtro opcional. Substitua a função buscarTodas por este código:

```js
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
```

2. Ensinar  o Controller a ler o filtro da URL: abrir o arquivo 'controllers/overviewController.js' e modificar a função 'getOverview':
```js
const getOverview = async (req, res) => {
    // Pegamos a palavra que o cliente enviou depois de '?tipo='
    const tipoDesejado = req.query.tipo;

    // Mandamos essa palavra para o nosso Model
    const financas = await transacaoModel.buscarTodas(tipoDesejado);
    
    res.json(financas);
};
```

3. Com o servidor rodando (node server.js), abra o seu outro terminal. Vamos pedir para o servidor listar apenas as saídas (neste caso, deve retornar apenas a compra do Tênis).

```Bash
curl "http://localhost:3000/overview?tipo=saida"
```

Resumo da Seção: Nós usamos Query Parameters (req.query) para criar filtros dinâmicos nas nossas buscas. O cliente envia o filtro na URL após um ponto de interrogação (ex: ?tipo=entrada), o Controller extrai essa informação e a repassa para o Model, que usa a cláusula WHERE do SQL para trazer apenas as linhas que combinam com o filtro.

Calma, respira! É super normal se sentir assim agora. Essa é exatamente a parte em que 90% das pessoas que estão aprendendo backend dão uma travada. 

Nós vimos três formas diferentes de receber informações do cliente num espaço de tempo curto (`body`, `params` e `query`). Elas parecem a mesma coisa, mas não são. Vamos dar um passo para trás e esquecer o código por um minuto.

Imagine que você está construindo o **AprovIA** e precisa organizar como os estudantes vão acessar os materiais de estudo. Pense nessas três ferramentas como formas diferentes do estudante pedir algo para o seu servidor:

#### 1. O Alvo Específico (`req.params`) 🎯
Usamos quando queremos apontar para **uma coisa exata** e única. O ID faz parte do "caminho" da URL, separado por barras.
* **Cenário:** O estudante quer abrir a matéria de Física, que no sistema tem o ID número 5.
* **URL:** `aprovia.com/materias/5`
* **Como o servidor lê:** Ele olha para a Rota e pega o número **5** usando o `req.params`. É como dizer: *"Vá exatamente na prateleira 5"*.



#### 2. O Filtro de Pesquisa (`req.query`) 🔎
Usamos quando queremos uma lista, mas com **condições**. Ele sempre aparece no final da URL, logo depois de um ponto de interrogação `?`.
* **Cenário:** O estudante quer ver todas as matérias, mas filtrar apenas as que têm dificuldade "alta".
* **URL:** `aprovia.com/materias?dificuldade=alta`
* **Como o servidor lê:** Ele olha depois do `?` e pega a palavra **"alta"** usando o `req.query`. É como dizer: *"Me traga uma lista, mas só as difíceis"*.

#### 3. O Pacote Escondido (`req.body`) 📦
Usamos quando a informação é **grande ou sensível** e não cabe na URL. É o conteúdo real do pedido, que viaja escondido.
* **Cenário:** O estudante preencheu um formulário gigante para criar um novo plano de estudos com várias datas e horários.
* **URL:** `aprovia.com/planos` (A URL fica limpa!)
* **Como o servidor lê:** Ele abre a caixa do pedido e tira os dados de lá de dentro usando o `req.body`. É como entregar uma encomenda fechada nos Correios.

---

**Resumo para não esquecer:**
* Se tá na URL depois de uma barra (`/5`) para achar um item específico ➡️ **`params`**
* Se tá na URL depois de um ponto de interrogação (`?tipo=entrada`) para filtrar uma lista ➡️ **`query`**
* Se não tá na URL, mas viajou escondido no pacote (como preencher um formulário novo) ➡️ **`body`**


# O tratamento de erros do DB

Se o arquivo do seu banco de dados corromper, ou se o disco do servidor encher, o nosso código atual simplesmente "quebraria" e o servidor desligaria sozinho. Para evitar isso, nós usamos um conceito chamado Tratamento de Erros.

No JavaScript, o código é protegido usando o bloco try...catch. Resumidamente o código tenta fazer uma operação, se ocorrer algum erro ele captura e devolve uma mensagem, ao invez de derrubar o servidor.

O primeiro passo é atualizar a função 'criarTransacao' para que o servidor não caia caso o banco de dados falhar. Para isso, substituir o código da função por:
```js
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
```
Assim como o 400 significa que o cliente fez um pedido ruim (esqueceu a descrição, por exemplo), o status 500 (Internal Server Error) é a forma padrão da internet de dizer: "O cliente fez tudo certinho, mas a nossa cozinha pegou fogo e não conseguimos entregar o prato".

*OBS.: Implementar para as outras funções*

# 10. SEGURANÇA E CONFIGURAÇÃO

Aplicações web reais (como plataformas de planejamento de estudos, por exemplo, onde os usuários confiam seus dados ao seu sistema), NUNCA pode-se deixar configurações sensíveis "soltas" no código.

## 10.1 Protegendo segredos (Variáveis de ambiente)

No arquivo 'server.js' usamos const PORT = 3000;. Porém, em produção, a porta não é escolhida por você, e sim pela empresa de hospedagem. Outro problema é que senhas de banco de dados ou outras credenciais não devem ficar escritas diretamente no código, pois se forem publicadas no GitHub, qualquer pessoa terá acesso.

A solução é usar Variáveis de Ambiente em arquivos .env. Esses arquivos guardam informações sensíveis de forma segura, não são enviados para a internet nem para o GitHub, e o código apenas lê os valores definidos neles.

#### Passo 1: Instalação do pacote dotenv

No terminal instalar:
```bash
npm install dotenv
```
#### Passo 2: Criar arquivo env
Na pasta principal do projeto, criar um arquivo chamado exatamente:
```
.env
```
Abrir esse arquivo .env e digite as suas configurações nele. Não use aspas nem ponto e vírgula aqui:
```
PORTA_SERVIDOR=3000
NOME_BANCO=banco.db
```
#### Passo 3: Ensinando o 'Gerente'
Abrir o arquivo 'server.js' e indicar para ele carregar essas variáveis secretas logo na primeira linha, usando 'process.env':

```js
// 1. Essa linha deve ser a PRIMEIRA de todas. Ela abre o arquivo .env e carrega os segredos.
require('dotenv').config();

const express = require('express');
const app = express();

// 2. Agora o servidor pega a porta do arquivo secreto. 
// O "|| 3000" é um plano B: se o arquivo .env sumir, ele usa a 3000 por garantia.
const PORT = process.env.PORTA_SERVIDOR || 3000;

app.use(express.json());

// ... (o resto do código do seu server.js continua exatamente igual para baixo) ...
```
Arquivos .env (Environment) guardam configurações sensíveis e chaves de segurança. Usamos a biblioteca dotenv para carregar esses dados na memória do Node.js, e acessamos eles no código através do comando process.env.NOME_DA_VARIAVEL. Isso deixa o código pronto para ser compartilhado no portfólio sem vazar senhas.

Para definir quais as variáveis que são necessárias sem exposição de dados sensíveis, o padrão é criar um arquivo "molde" inofensivo chamdo .env.example . 

Esse arquivo vai com dados falsos ou vazios, servindo apenas como um manual de instruções. Além disso, é necessário criar um "guarda-costas" para impedir que o arquivo .env vá para a internet sem querer.
 
Para não expor sem querer o arquivo .env, configuramos o .gitignore

#### Passo 4: Criar o exemplo

Na raiz do do projeto, criar um arquivo chamado
```
.env.example
```
Dentro dele inserir apenas as chaves com valores falsos:

```
PORTA_SERVIDOR=3000
NOME_BANCO=seu_banco_aqui.db
```

Ainda na raiz, criar o arquivo 
```
.gitignore
```
Dentro do arquivo colocar:
```Plaintext
# Ignorar as senhas e configurações locais
.env

# Ignorar a pasta de pacotes (ela é muito pesada e o package.json já sabe como recriá-la)
node_modules/

# Ignorar o banco de dados real (não queremos expor as transações financeiras dos usuários!)
*.db
```
Dentro desse arquivo pode listar quais arquivos não querem ser enviados ao GitHub.

Resumo da Seção: Usamos o arquivo .env.example para mostrar a outros desenvolvedores quais variáveis o projeto exige, sem expor dados reais. Para garantir que arquivos sensíveis (como o .env real e o banco de dados) ou arquivos muito pesados (como a pasta node_modules) não sejam copiados para o GitHub, nós listamos os nomes deles dentro do arquivo .gitignore.

Se um avaliador baixar o seu código do GitHub hoje, ele não vai receber a pasta node_modules (porque nós a bloqueamos no .gitignore). Qual comando ele terá que digitar no terminal dele, logo após baixar o código, para que o Node.js leia o package.json e baixe o Express e o SQLite automaticamente de volta para a máquina dele? Basta digitar:
```bash
npm install
```

Até agora a estrutura do código final é:
```PlainText
financas-backend/
├── config/
│   └── database.js         (Conecta e cria a tabela no SQLite)
├── controllers/
│   └── overviewController.js (O "chef" com try/catch e regras)
├── models/
│   └── transacaoModel.js   (A despensa que fala SQL de verdade)
├── routes/
│   └── overview.js         (O garçom com GET, POST, PUT, DELETE)
├── .env                    (Seus segredos locais - NÃO vai pro GitHub)
├── .env.example            (O molde para o GitHub)
├── .gitignore              (O segurança do GitHub)
├── banco.db                (Seu banco de dados real com as transações)
├── package.json            (A identidade do projeto)
└── server.js               (O gerente que liga tudo e tem o Middleware)
```

# DIFERENÇA ENTRE BACKEND E API 

> **Antes de avançar, não entendi: como já tenho uma API RESTful completa se eu estava apenas desenvolvendo o backend? Ao criar um backend, automaticamente estou criando uma API?**

É muito comum confundir esses termos porque, no mercado de trabalho, as pessoas usam "Backend" e "API" como se fossem a mesma coisa. Mas eles são conceitos diferentes que trabalham juntos.
.

#### 1. O que é o Backend? (A Cozinha) 🍳
O Backend é tudo o que roda por trás dos panos. É o servidor ligado, o banco de dados (SQLite), a lógica matemática de calcular coisas (o Controller) e a segurança. Pense no Backend como a cozinha inteira do restaurante. A cozinha existe, tem comida, tem cozinheiros e tem regras.

#### 2. O que é a API? (O Garçom e o Cardápio) 📝
A sigla API significa Application Programming Interface (Interface de Programação de Aplicações). A API é apenas a ponte de comunicação. É como o seu backend permite que outros programas conversem com ele. Pense na API como o garçom e o cardápio. O cliente (o aplicativo do celular) não pode entrar na cozinha e pegar a comida no banco de dados. Ele precisa olhar o cardápio (suas Rotas, como /overview) e fazer o pedido para o garçom usando uma linguagem combinada (o formato JSON).

#### 3. Respondendo à sua pergunta: Todo Backend é uma API? 🤔
Não. Se você desenvolve um backend, você não cria obrigatoriamente uma API.

Muitos anos atrás, os backends eram feitos de forma que o próprio servidor criava a tela visual do site (o HTML) e mandava a tela pronta para o usuário. Não existia essa "ponte" de dados JSON. A cozinha entregava o prato direto na mesa, sem garçom.

Mas, no seu projeto, você usou o express.json() e criou rotas (routes/overview.js) que não devolvem telas visuais, mas sim dados puros. Ao fazer isso, você construiu um Backend que expõe uma API para o mundo exterior.

#### 4. E por que "RESTful"? 🌐
REST é apenas um conjunto de regras de boa educação para essa API funcionar de forma que qualquer programador do mundo entenda.

Você tem uma API RESTful porque você obedeceu a essas regras perfeitamente:

```PlainText
Usou o método GET para ler.

Usou o método POST para criar.

Usou o método PUT para atualizar.

Usou o método DELETE para apagar.

Usou URLs lógicas e padronizadas (ex: /overview e /overview/3).
```

Resumo da Seção: O Backend é o cérebro e o armazenamento do sistema (o servidor e o banco de dados). A API é a ponte (as rotas e o JSON) que você construiu "na borda" desse backend para permitir que aplicativos de celular ou sites frontend conversem com ele. O termo "RESTful" significa apenas que a sua ponte segue o padrão mundial de organização da internet (usando GET, POST, PUT, DELETE).

**Se tem comunição, temos uma API. Um backend sem rotas configuradas é um sistema isolado. A API é justamente a camada de comunicação (construída com ferramentas como o Express) que permite que o mundo exterior interaja com o seu servidor.**