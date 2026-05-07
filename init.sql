-- Criação das tabelas do sistema bancário

-- Tabela de clientes
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    telefone VARCHAR(20),
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de contas
CREATE TABLE IF NOT EXISTS contas (
    id SERIAL PRIMARY KEY,
    numero VARCHAR(20) UNIQUE NOT NULL,
    agencia VARCHAR(10) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    saldo DECIMAL(15, 2) DEFAULT 0.00,
    cliente_id INTEGER REFERENCES clientes(id),
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de transações
CREATE TABLE IF NOT EXISTS transacoes (
    id SERIAL PRIMARY KEY,
    conta_id INTEGER REFERENCES contas(id),
    tipo VARCHAR(20) NOT NULL,
    valor DECIMAL(15, 2) NOT NULL,
    descricao TEXT,
    data_transacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir dados de exemplo
INSERT INTO clientes (nome, email, telefone) VALUES
('João Silva', 'joao@email.com', '11987654321'),
('Maria Santos', 'maria@email.com', '11987654322');

INSERT INTO contas (numero, agencia, tipo, saldo, cliente_id) VALUES
('12345-6', '0001', 'Corrente', 1500.00, 1),
('12345-7', '0001', 'Poupança', 2500.00, 1),
('12345-8', '0002', 'Corrente', 850.00, 2);

