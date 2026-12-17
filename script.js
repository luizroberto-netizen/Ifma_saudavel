const loginForm = document.querySelector('#loginForm');
const cadastroForm = document.querySelector('#cadastroForm');
const tituloAuth = document.querySelector('#titulo-auth');
const subtituloAuth = document.querySelector('#subtitulo-auth');

const mensagemLogin = document.querySelector('#mensagem');
const mensagemCadastro = document.querySelector('#mensagem-cadastro');

const campoSenha = document.querySelector('#senha');
const botaoMostrar = document.querySelector('#alternarSenha');
const campoSenhaCadastro = document.querySelector('#cad-senha');
const botaoMostrarCadastro = document.querySelector('#alternarSenhaCadastro');

const botaoEntrar = loginForm.querySelector('.botao-entrar');
const botaoCadastrar = cadastroForm.querySelector('.botao-entrar');

// Alternar entre mostrar e ocultar senha
function configurarMostrarSenha(botao, campo) {
    botao.addEventListener('click', () => {
        const estaOculta = campo.type === 'password';
        campo.type = estaOculta ? 'text' : 'password';
        botao.textContent = estaOculta ? 'Ocultar' : 'Mostrar';
        botao.setAttribute('aria-label', estaOculta ? 'Ocultar senha' : 'Mostrar senha');
        botao.setAttribute('aria-pressed', String(estaOculta));
    });
}

configurarMostrarSenha(botaoMostrar, campoSenha);
configurarMostrarSenha(botaoMostrarCadastro, campoSenhaCadastro);

function exibirMensagem(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = 'mensagem ' + tipo;
}

// Alternar para a tela de Cadastro
document.querySelector('#irParaCadastro').addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    cadastroForm.style.display = 'block';
    tituloAuth.textContent = 'Criar Conta';
    subtituloAuth.textContent = 'Preencha seus dados para se cadastrar.';
    exibirMensagem(mensagemLogin, '', '');
});

// Alternar para a tela de Login
document.querySelector('#irParaLogin').addEventListener('click', (e) => {
    e.preventDefault();
    cadastroForm.style.display = 'none';
    loginForm.style.display = 'block';
    tituloAuth.textContent = 'Login';
    subtituloAuth.textContent = 'Use a matrícula e a senha da sua conta.';
    exibirMensagem(mensagemCadastro, '', '');
});

// Enviar formulário de LOGIN
loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const matricula = document.querySelector('#matricula').value.trim();
    const senha = campoSenha.value;

    botaoEntrar.disabled = true;
    botaoEntrar.textContent = 'Verificando...';
    exibirMensagem(mensagemLogin, '', '');

    try {
        const resposta = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ matricula, senha })
        });

        const dados = await resposta.json();

        if (resposta.ok && dados.sucesso) {
            sessionStorage.setItem('estaLogado', 'true');
            sessionStorage.setItem('usuarioLogado', dados.usuario.nome);
            sessionStorage.setItem('perfilUsuario', dados.usuario.perfil);
            sessionStorage.setItem('matriculaUsuario', dados.usuario.matricula);
            sessionStorage.setItem('token', dados.token);

            exibirMensagem(mensagemLogin, 'Login realizado! Redirecionando...', 'sucesso');

            setTimeout(() => {
                window.location.href = dados.redirect || 'paginainicial.html';
            }, 800);
        } else {
            exibirMensagem(mensagemLogin, dados.mensagem || 'Matrícula ou senha incorretos.', 'erro');
            botaoEntrar.disabled = false;
            botaoEntrar.textContent = 'Entrar';
        }
    } catch (erro) {
        console.error(erro);
        exibirMensagem(mensagemLogin, 'Erro ao conectar com o servidor.', 'erro');
        botaoEntrar.disabled = false;
        botaoEntrar.textContent = 'Entrar';
    }
});

// Enviar formulário de CADASTRO
cadastroForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nome = document.querySelector('#cad-nome').value.trim();
    const matricula = document.querySelector('#cad-matricula').value.trim();
    const senha = campoSenhaCadastro.value;

    botaoCadastrar.disabled = true;
    botaoCadastrar.textContent = 'Cadastrando...';
    exibirMensagem(mensagemCadastro, '', '');

    try {
        const resposta = await fetch('/api/cadastro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, matricula, senha })
        });

        const dados = await resposta.json();

        if (resposta.ok && dados.sucesso) {
            exibirMensagem(mensagemCadastro, dados.mensagem, 'sucesso');
            cadastroForm.reset();

            setTimeout(() => {
                document.querySelector('#irParaLogin').click();
                document.querySelector('#matricula').value = matricula;
                botaoCadastrar.disabled = false;
                botaoCadastrar.textContent = 'Cadastrar';
            }, 1200);
        } else {
            exibirMensagem(mensagemCadastro, dados.mensagem || 'Não foi possível cadastrar.', 'erro');
            botaoCadastrar.disabled = false;
            botaoCadastrar.textContent = 'Cadastrar';
        }
    } catch (erro) {
        console.error(erro);
        exibirMensagem(mensagemCadastro, 'Erro ao conectar com o servidor.', 'erro');
        botaoCadastrar.disabled = false;
        botaoCadastrar.textContent = 'Cadastrar';
    }
});