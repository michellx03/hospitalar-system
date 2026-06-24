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
        sexo: document.getElementById("sexo").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    // 🔥 SE ESTIVER EDITANDO
    if (editIndex !== null) {

        const id = pacientes[editIndex].id;

        fetch("/api/pacientes/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(paciente)
        })
        .then(res => res.json())
        .then(() => {
            alert("Paciente atualizado!");
            carregarPacientes();
            novoPaciente();
        });

    } else {

        // 🔥 NOVO CADASTRO
        fetch("/api/pacientes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(paciente)
        })
        .then(res => res.json())
        .then(() => {
            alert("Paciente cadastrado!");
            carregarPacientes();
            novoPaciente();
        });
    }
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
    document.getElementById("cidade").value = p.cidade;
    document.getElementById("estado").value = p.estado;
    document.getElementById("sexo").value = p.sexo;

    editIndex = index;
}

//Excluir paciente
function excluirPaciente(index){

    if(confirm("Deseja realmente excluir este paciente?")){

        const id = pacientes[index].id;

        fetch("/api/pacientes/" + id, {
            method: "DELETE"
        })
        .then(() => {
            carregarPacientes();
        });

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
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
}

//Limpa Campos para Novo Paciente
function novoPaciente(){
    editIndex = null;
    limparCampos();
}

// Carregar Paciente Pesistencia
function carregarPacientes() {
    fetch("/api/pacientes")
        .then(res => res.json())
        .then(data => {
            pacientes = data;
            renderizarLista(data);
        });
}

//Rederinza Paciente Tempo Real
function renderizarLista(data){

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    data.forEach((p, index) => {

        const idade = calcularIdade(p.nascimento);

        lista.innerHTML += `
            <div class="paciente">

                <b>${p.nome}</b><br>

                👩‍👦 Mãe: ${p.mae}<br>
                📞 Telefone: ${p.telefone}<br>
                📍 Cidade: ${p.cidade} - ${p.estado}<br>
                🎂 ${formatarData(p.nascimento)} - ${idade} anos<br>
                📄 CPF: ${p.cpf}<br>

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

//Pesquisa Paciente Nome/CPF
function filtrarPacientes(){

    let termo = document.getElementById("busca").value.toLowerCase();

    let filtrados = pacientes.filter(p => 
        p.nome.toLowerCase().includes(termo) ||
        p.cpf.toLowerCase().includes(termo)
    );

    renderizarLista(filtrados);
}

// Formata data padrao Pt-Br
function formatarData(data) {
    if (!data) return "";

    const [ano, mes, dia] = data.split("-");
    return `${dia}-${mes}-${ano}`;
}

// Calcula data de nascimento
function calcularIdade(nascimento) {
    if (!nascimento) return "";

    const hoje = new Date();
    const nasc = new Date(nascimento);

    let idade = hoje.getFullYear() - nasc.getFullYear();

    const m = hoje.getMonth() - nasc.getMonth();

    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }

    return idade;
}

// Carregar pacientes na tela
window.onload = function(){
    carregarPacientes();
};