const form = document.getElementById('form');
const lista = document.getElementById('lista');
let dados = JSON.parse(localStorage.getItem('dadosNotas')) || [];

function atualizarTela() {
    lista.innerHTML = '';

    for (let i = 0; i < dados.length; i++) {
        let x = dados[i];
        let cor = x.status === 'Aprovado' ? 'aprovado' : 'reprovado';

        lista.innerHTML += `
            <tr>
                <td>${x.aluno}</td>
                <td>${x.materia}</td>
                <td>${x.nota1}</td>
                <td>${x.nota2}</td>
                <td>${x.media}</td>
                <td class="${cor}">${x.status}</td>
                <td><button class="excluir" onclick="remover(${i})">Excluir</button></td>
            </tr>
        `;
    }
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    let n1 = parseFloat(document.getElementById('nota1').value);
    let n2 = parseFloat(document.getElementById('nota2').value);
    let media = ((n1 + n2) / 2).toFixed(1);

    dados.push({
        aluno: document.getElementById('aluno').value,
        materia: document.getElementById('materia').value,
        nota1: n1,
        nota2: n2,
        media: media,
        status: media >= 6 ? 'Aprovado' : 'Reprovado'
    });

    localStorage.setItem('dadosNotas', JSON.stringify(dados));
    atualizarTela();
    form.reset();
});

function remover(i) {
    dados.splice(i, 1);
    localStorage.setItem('dadosNotas', JSON.stringify(dados));
    atualizarTela();
}

atualizarTela();