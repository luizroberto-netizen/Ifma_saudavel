const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Serve os arquivos HTML, CSS, JS e imagens da pasta atual
app.use(express.static(path.join(__dirname)));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// ROTA DE CADASTRO
app.post('/api/cadastro', async (req, res) => {
    const { nome, matricula, senha } = req.body;

    if (!nome || !matricula || !senha) {
        return res.status(400).json({
            sucesso: false,
            mensagem: 'Preencha nome, matrícula e senha.'
        });
    }

    const matriculaLimpa = String(matricula).trim();

    try {
        const [existente] = await db.query(
            'SELECT id FROM usuarios WHERE matricula = ?',
            [matriculaLimpa]
        );

        if (existente.length > 0) {
            return res.status(409).json({
                sucesso: false,
                mensagem: 'Esta matrícula já está cadastrada.'
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        await db.query(
            'INSERT INTO usuarios (nome, matricula, senha_hash) VALUES (?, ?, ?)',
            [String(nome).trim(), matriculaLimpa, senhaHash]
        );

        return res.status(201).json({
            sucesso: true,
            mensagem: 'Conta criada com sucesso! Agora você já pode entrar.'
        });
    } catch (erro) {
        console.error('Erro no cadastro:', erro);
        return res.status(500).json({
            sucesso: false,
            mensagem: 'Erro interno ao cadastrar usuário.'
        });
    }
});

// ROTA DE LOGIN
app.post('/api/login', async (req, res) => {
    const { matricula, senha } = req.body;

    if (!matricula || !senha) {
        return res.status(400).json({
            sucesso: false,
            mensagem: 'Preencha a matrícula e a senha.'
        });
    }

    try {
        const [rows] = await db.query(
            'SELECT * FROM usuarios WHERE matricula = ?',
            [String(matricula).trim()]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                sucesso: false,
                mensagem: 'Matrícula ou senha incorretos.'
            });
        }

        const usuario = rows[0];
        const senhaCorreta = await bcrypt.compare(senha, usuario.senha_hash);

        if (!senhaCorreta) {
            return res.status(401).json({
                sucesso: false,
                mensagem: 'Matrícula ou senha incorretos.'
            });
        }

        const token = jwt.sign(
            { id: usuario.id, matricula: usuario.matricula, perfil: usuario.perfil },
            process.env.JWT_SECRET || 'chave_padrao_desenvolvimento',
            { expiresIn: '2h' }
        );

        return res.json({
            sucesso: true,
            token,
            usuario: {
                id: usuario.id,
                matricula: usuario.matricula,
                nome: usuario.nome,
                perfil: usuario.perfil,
                campus: usuario.campus
            },
            redirect: 'paginainicial.html'
        });
    } catch (erro) {
        console.error('Erro no login:', erro);
        return res.status(500).json({
            sucesso: false,
            mensagem: 'Erro interno ao realizar login.'
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});