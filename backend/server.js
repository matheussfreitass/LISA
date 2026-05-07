const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Dados fake
let contas = [
    { id: 1, numero: '12345-6', agencia: '0001', saldo: 1500.00, tipo:'Corrente'},
    { id: 2, numero: '12345-7', agencia: '0001', saldo: 2500.00, tipo:'Poupança'},
    { id: 3, numero: '12345-8', agencia: '0002', saldo: 850.00, tipo:'Corrente'},
];

// Testa conexão com o banco no startup
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('❌ Erro ao conectar ao banco de dados:', err);
    } else {
        console.log('✅ Conexão com banco de dados OK! Timestamp:', res.rows[0].now);
    }
});

// Rota de teste
app.get('/', (req, res) => {
    res.json({ mensagem: 'Backend Node.js funcionando!' });
});

// Listar contas
app.get('/api/contas', (req, res) => {
    res.json(contas);
});

// Teste de conexão com banco
app.get('/api/test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            mensagem: 'Conexão com o banco de dados OK!',
            timestamp: result.rows[0].now
        });
    } catch (error) {
        console.error('Erro em /api/test:', error);
        res.status(500).json({ erro: error.message });
    }
});

// POST contas
app.post('/api/contas', (req, res) => {
    try {
        const { numero, agencia, saldo, tipo } = req.body;
        if (!numero || !agencia || !saldo || !tipo) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        const novaConta = {
            id: contas.length > 0 ? Math.max(...contas.map(c => c.id)) + 1 : 1,
            numero,
            agencia,
            saldo: parseFloat(saldo),
            tipo,
        };
        contas.push(novaConta);

        res.status(201).json({
            mensagem: 'Conta criada com sucesso',
            conta: novaConta
        });
    } catch (error) {
        console.error('Erro em POST /api/contas:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Tratamento de erros não capturados
process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
});

// Iniciar servidor
const server = app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});

// Fecha conexão do pool ao desligar o servidor
process.on('SIGTERM', () => {
    console.log('SIGTERM recebido, encerrando...');
    pool.end();
    server.close();
});