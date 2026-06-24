let pacientes = [];
let editIndex = null;

//Salvar Paciente
function salvarPaciente(){

    let paciente = {
        nome: document.getElementById("nome").value,
        rg: document.getElementById("rg").value,
        cpf: document.getElementById("cpf").value,
        mae: document.getElementById("mae").value,
        pai: document.getElementById("pai").value,
        nascimento: document.getElementById("nascimento").value,
        telefone: document.getElementById("telefone").value,
        endereco: document.getElementById("endereco").value,
        sexo: document.getElementById("sexo").value
    };

    if(editIndex === null){
        pacientes.push(paciente);
        alert("Paciente cadastrado!");
    } else {
        pacientes[editIndex] = paciente;
        alert("Paciente atualizado!");
    }

    novoPaciente(); // já limpa e reseta modo edição
    listarPacientes();
}

//Listar Pacientes
function listarPacientes(){

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    pacientes.forEach((p, index) => {

        lista.innerHTML += `
        <div class="paciente">
            <b>${p.nome}</b><br>
            RG: ${p.rg} | CPF: ${p.cpf}<br>
            📞 ${p.telefone}<br>
            🎂 ${p.nascimento}<br>

            <button onclick="editarPaciente(${index})">
                Alterar
            </button>

            <button onclick="excluirPaciente(${index})">
                Excluir
            </button>
        </div>
        `;
    });
}

//Editar Paciente
function editarPaciente(index){

    let p = pacientes[index];

    document.getElementById("nome").value = p.nome;
    document.getElementById("rg").value = p.rg;
    document.getElementById("cpf").value = p.cpf;
    document.getElementById("mae").value = p.mae;
    document.getElementById("pai").value = p.pai;
    document.getElementById("nascimento").value = p.nascimento;
    document.getElementById("telefone").value = p.telefone;
    document.getElementById("endereco").value = p.endereco;
    document.getElementById("sexo").value = p.sexo;

    editIndex = index;
}

//Excluir paciente
function excluirPaciente(index){

    if(confirm("Deseja realmente excluir este paciente?")){
        pacientes.splice(index, 1);
        listarPacientes();
    }
}

//Limpa Campos
function limparCampos(){
    document.getElementById("nome").value = "";
    document.getElementById("mae").value = "";
    document.getElementById("pai").value = "";
    document.getElementById("nascimento").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("endereco").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("rg").value = "";
    document.getElementById("cpf").value = "";
}

//Limpa Campos para Novo Paciente
function novoPaciente(){
    editIndex = null;
    limparCampos();
}