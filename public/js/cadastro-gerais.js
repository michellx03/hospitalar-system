let medicos = [];
let pacientes = [];

/* =======================
   CADASTRO MÉDICO
======================= */
function cadastrarMedico(){

    let medico = {
        nome: document.getElementById("med_nome").value,
        cpf: document.getElementById("med_cpf").value,
        crm: document.getElementById("med_crm").value,
        especialidade: document.getElementById("med_especialidade").value,
        sexo: document.getElementById("med_sexo").value
    };

    medicos.push(medico);

    console.log("Médicos:", medicos);
    alert("Médico cadastrado com sucesso!");
}

/* =======================
   CADASTRO PACIENTE
======================= */
function cadastrarPaciente(){

    let paciente = {
        nome: document.getElementById("pac_nome").value,
        mae: document.getElementById("pac_mae").value,
        pai: document.getElementById("pac_pai").value,
        nascimento: document.getElementById("pac_nascimento").value,
        telefone: document.getElementById("pac_telefone").value,
        endereco: document.getElementById("pac_endereco").value,
        sexo: document.getElementById("pac_sexo").value
    };

    pacientes.push(paciente);

    console.log("Pacientes:", pacientes);
    alert("Paciente cadastrado com sucesso!");
}