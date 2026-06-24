let pacientes = [];
let medicos = [
    "Dr. João Cardiologista",
    "Dra. Ana Pediatra",
    "Dr. Carlos Ortopedista"
];

let agendamentos = [];

// carregar médicos no select
function carregarMedicos(){
    const select = document.getElementById("medicoSelect");

    medicos.forEach(m => {
        let option = document.createElement("option");
        option.value = m;
        option.textContent = m;
        select.appendChild(option);
    });
}

// cadastrar paciente
function cadastrarPaciente(){
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;
    let tel = document.getElementById("telefone").value;

    let paciente = { nome, cpf, tel };
    pacientes.push(paciente);

    atualizarPacientes();

    alert("Paciente cadastrado!");
}

// atualizar select pacientes
function atualizarPacientes(){
    const select = document.getElementById("pacienteSelect");
    select.innerHTML = "";

    pacientes.forEach((p, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = p.nome;
        select.appendChild(option);
    });
}

// agendar consulta
function agendarConsulta(){
    let pacienteIndex = document.getElementById("pacienteSelect").value;
    let medico = document.getElementById("medicoSelect").value;
    let data = document.getElementById("data").value;
    let hora = document.getElementById("hora").value;

    let agendamento = {
        paciente: pacientes[pacienteIndex],
        medico,
        data,
        hora
    };

    agendamentos.push(agendamento);

    alert("Consulta agendada!");
}

// init
window.onload = () => {
    carregarMedicos();
};