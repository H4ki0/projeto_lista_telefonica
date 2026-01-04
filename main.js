const form = document.getElementById('form-list');
const tbody = document.querySelector('tbody');

const contatos = [];
let contador = 0;

form.addEventListener('submit', function (e) {
    e.preventDefault();
    adicionarContato();
});

function adicionarContato() {
    const nomeInput = document.getElementById('nome');
    const numeroInput = document.getElementById('numero');

    const nome = nomeInput.value.trim();
    const telefone = numeroInput.value.replace(/\D/g, '');

    if (nome === '') {
        alert('Nome inválido');
        return;
    }

    if (telefone.length !== 10 && telefone.length !== 11) {
        alert('Telefone inválido')
        return;
    }

    const nomeExiste = contatos.some(c => c.nome === nome);
    if (nomeExiste) {
        alert('Nome já cadastrado');
        return;
    }

    contatos.push({ nome, telefone });

    const tr = document.createElement('tr');

    tr.innerHTML =
        `<td>${nome}</td>
        <td>${telefone}</td>
        <td>✔️</td>`;

    tbody.appendChild(tr);
    contador++;
    document.getElementById('contact-add').textContent = contador;

    nomeInput.value = '';
    numeroInput.value = '';
}
