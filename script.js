let alunos = JSON.parse(localStorage.getItem('dadosNotas')) || [];

function atualizar() {
    lista.innerHTML = "<tr><th>Aluno</th><th>Materia</th><th>Nota 1</th><th>Nota 2</th><th>Media</th><th>Situação</th><th>Ação</th></tr>";
    
    let i = 0;
    while (i < alunos.length) {
        let x = alunos[i];
            
        lista.innerHTML += "<tr><td>" + x.aluno + "</td><td>" + x.materia + "</td><td>" + x.nota1 + "</td><td>" + x.nota2 + "</td><td>" + x.media + "</td><td>" + x.status + "</td><td><button class='excluir' onclick='remover(" + i + ")'>Excluir</button></td></tr>";
        
        i++;
    }
}

form.onsubmit = function(e) {
    e.preventDefault();

    let nome = document.getElementById('aluno').value;
    let mat = document.getElementById('materia').value;
    let n1 = Number(document.getElementById('nota1').value);
    let n2 = Number(document.getElementById('nota2').value);

    let media = (n1 + n2) / 2;
    let sit = "Reprovado";

    if (media >= 6) {
        sit = "Aprovado";
    }

    let dadosAlunos = {
        aluno: nome,
        materia: mat,
        nota1: n1,
        nota2: n2,
        media: media,
        status: sit
    };

    alunos.push(dadosAlunos);
    localStorage.setItem('dadosNotas', JSON.stringify(alunos));
    
    atualizar();
    form.reset();
}

function remover(pos) {
    alunos.splice(pos, 1);
    localStorage.setItem('dadosNotas', JSON.stringify(alunos));
    atualizar();
}

atualizar();