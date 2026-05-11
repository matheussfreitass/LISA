require('dotenv').config({path: '../.env'});

console.log('🔍 Variáveis carregadas:');
console.log('  DB:', process.env.POSTGRES_DB);
console.log('  HOST: localhost');
console.log('  PORT:', process.env.POSTGRES_PORT);

const express = require('express');
const cors = require('cors');
const pool = require('./src/config/database');

const app = express();
const PORT = process.env.API_PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    sistema: 'LISA',
    versao: '1.0.0',
    timestamp: new Date()
  });
});

// Status da API
app.get('/api/status', (req, res) => {
  res.json({
    sistema: 'LISA - Inventário Leopoldina',
    banco: 'PostgreSQL 15',
    versao: '1.0.0',
    ambiente: process.env.NODE_ENV || 'development'
  });
});

pool.query('SELECT NOW()',(err,res) => {
  if(err){
    console.log('❌ Erro ao conectar ao banco de dados:', err);
    process.exit(1);
  }else{
    console.log('✅ Banco de dados conectado com sucesso!');
    console.log('⏰ Hora do banco:', res.rows[0].now);

    //Iciar servidor após confirmação
    app.listen(PORT, () => {
      console.log(`🚀 LISA Backend rodando em http://localhost:${PORT}`);
      console.log(`📊 pgAdmin disponível em http://localhost:5050`);
    });
  }
});

module.exports = app;