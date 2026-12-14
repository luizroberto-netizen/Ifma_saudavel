const form = document.querySelector('#loginForm');
const mensagem = document.querySelector('#mensagem');
const campoSenha = document.querySelector('#senha');
const botaoMostrar = document.querySelector('#alternarSenha');
const botaoEntrar = form.querySelector('.botao-entrar');

// Usuários de teste direto no frontend (sem servidor e sem MySQL)
const usuariosMock = [
    {
        id: 1,
        nome: 'admin',
        matricula: 'ADMIN001',
        senha: '1234',
        perfil: 'admin',
        campus: 'São José de Ribamar',
        redirect: 'paginainicial.html'
    },
    {
        id: 2,
        nome: 'Aluno IFMA Teste',
        matricula: '20261SJR0001',
        senha: '123',
        perfil: 'aluno',
        campus: 'São José de Ribamar',
        redirect: 'paginainicial.html'
    }
];

// Mostrar ou ocultar a senha
botaoMostrar.addEventListener('click', () => {
    const estaOculta = campoSenha.type === 'password';
    campoSenha.type = estaOculta ? 'text' : 'password';
    botaoMostrar.textContent = estaOculta ? 'Ocultar' : 'Mostrar';
    botaoMostrar.setAttribute('aria-label', estaOculta ? 'Ocultar senha' : 'Mostrar senha');
    botaoMostrar.setAttribute('aria-pressed', String(estaOculta));
});

function exibirMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = 'mensagem ' + tipo;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const digitado = document.querySelector('#matricula').value.trim().toLowerCase();
    const senhaDigitada = campoSenha.value;

    botaoEntrar.disabled = true;
    botaoEntrar.textContent = 'Verificando...';
    exibirMensagem('', '');

    setTimeout(() => {
        const usuarioEncontrado = usuariosMock.find((u) => {
            const bateNome = String(u.nome || '').toLowerCase() === digitado;
            const bateMatricula = String(u.matricula || '').toLowerCase() === digitado;
            return (bateNome || bateMatricula) && u.senha === senhaDigitada;
        });

        if (usuarioEncontrado) {
            sessionStorage.setItem('estaLogado', 'true');
            sessionStorage.setItem('usuarioLogado', usuarioEncontrado.nome);
            sessionStorage.setItem('perfilUsuario', usuarioEncontrado.perfil);
            sessionStorage.setItem('matriculaUsuario', usuarioEncontrado.matricula);

            exibirMensagem('Login realizado! Redirecionando...', 'sucesso');

            setTimeout(() => {
                window.location.href = usuarioEncontrado.redirect;
            }, 800);
        } else {
            exibirMensagem('Matrícula/usuário ou senha incorretos.', 'erro');
            botaoEntrar.disabled = false;
            botaoEntrar.textContent = 'Entrar';
        }
    }, 600);
});