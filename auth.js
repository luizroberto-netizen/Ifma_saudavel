
function verificarAutenticacao() {
    if (sessionStorage.getItem('estaLogado') !== 'true') {
        window.location.replace('index.html');
    }
}

verificarAutenticacao();


window.addEventListener('pageshow', (event) => {
    if (event.persisted || sessionStorage.getItem('estaLogado') !== 'true') {
        window.location.replace('index.html');
    }
});


function sairDoSistema(event) {
    if (event) event.preventDefault();
    sessionStorage.clear();
    window.location.replace('index.html');
}


document.addEventListener('DOMContentLoaded', () => {
    const botaoSair = document.querySelector('#btn-logout');
    if (botaoSair) {
        botaoSair.addEventListener('click', sairDoSistema);
    }
});