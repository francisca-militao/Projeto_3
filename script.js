let nome = "Teresa";
let idade = 17;
let alunoAtivo = true;
let nota;


const anoNascimento = 2009;


document.getElementById("linha1").textContent = "Nome: " + nome + " - Tipo: " + typeof nome;
document.getElementById("linha2").textContent = "Idade: " + idade + " - Tipo: " + typeof idade;
document.getElementById("linha3").textContent = "Aluno Ativo: " + alunoAtivo + " - Tipo: " + typeof alunoAtivo;
document.getElementById("linha4").textContent = "Nota: " + nota + " - Tipo: " + typeof nota;
document.getElementById("linha5").textContent = "Ano Nascimento: " + anoNascimento + " - Tipo: " + typeof anoNascimento;