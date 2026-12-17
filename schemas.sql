CREATE DATABASE IF NOT EXISTS cadastro_login;
USE cadastro_login;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    matricula VARCHAR(50) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil VARCHAR(20) DEFAULT 'aluno',
    campus VARCHAR(100) DEFAULT 'São José de Ribamar',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);