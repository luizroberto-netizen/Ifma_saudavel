const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

function carregarAlunos() {
    const caminho = path.join(__dirname, 'alunos-ifma.json');
    return JSON.parse(fs.readFileSync(caminho, 'utf-8'));
}

// Futura troca para MySQL: consultar a tabela `usuarios` / `alunos` com mysql2
function autenticarAluno(matricula, senha) {
    const alunos = carregarAlunos();
    return alunos.find(
        (aluno) =>
            String(aluno.matricula).trim() === String(matricula).trim() &&
            aluno.senha === senha
    );
}

app.post('/api/login', (req, res) => {
    const { matricula, senha } = req.body;

    if (!matricula || !senha) {
        return res.status(400).json({
            sucesso: false,
            mensagem: 'Preencha a matrícula e a senha.'
        });
    }

    const aluno = autenticarAluno(matricula, senha);

    if (!aluno) {
        return res.status(401).json({
            sucesso: false,
            mensagem: 'Matrícula ou senha incorretos.'
        });
    }

    return res.json({
        sucesso: true,
        usuario: {
            id: aluno.id,
            matricula: aluno.matricula,
            nome: aluno.nome,
            perfil: aluno.perfil,
            campus: aluno.campus
        },
        redirect: 'paginainicial.html'
    });
});

app.listen(3000, () => {
    console.log('Servidor em http://localhost:3000');
});