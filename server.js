const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json()); // 👈 IMPORTANTE

const filePath = path.join(__dirname, "pacientes.json");

let pacientes = [];

// CARREGAR AO INICIAR SERVIDOR
function carregarPacientes() {
    if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, "utf8");
        pacientes = JSON.parse(data || "[]");
    }
}

// SALVAR NO ARQUIVO
function salvarArquivo() {
    fs.writeFileSync(filePath, JSON.stringify(pacientes, null, 2));
}

/* -----------------------------------
----- ROTAS DE ACESSO ----------------
------------------------------------*/

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/secretarias", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "secretarias.html"));
});

app.get("/medicos", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "medicos.html"));
});

app.get("/cadastros", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "cadastro-gerais.html"));
});

app.get("/pacientes", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pacientes.html"));
});

app.get("/convenios", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "convenios.html"));
});

app.get("/produtos", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "produtos.html"));
});

app.get("/itens", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "itens.html"));
});

/* -----------------------------------
----- API PACIENTES ------------------
------------------------------------*/

app.post("/api/pacientes", (req, res) => {
    const paciente = req.body;

    paciente.id = Date.now();

    pacientes.push(paciente);

    salvarArquivo();

    res.json(paciente);
});

app.get("/api/pacientes", (req, res) => {
    res.json(pacientes);
});

// Excluir Paciente
app.delete("/api/pacientes/:id", (req, res) => {

    const id = Number(req.params.id);

    pacientes = pacientes.filter(p => p.id !== id);

    salvarArquivo();

    res.json({ ok: true });
});

// Alterar Paciente
app.put("/api/pacientes/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = pacientes.findIndex(p => p.id === id);

    if (index !== -1) {
        pacientes[index] = {
            ...pacientes[index],
            ...req.body
        };

        salvarArquivo();

        res.json(pacientes[index]);
    } else {
        res.status(404).json({ error: "Paciente não encontrado" });
    }
});

/* -----------------------------------
----- INICIAR SERVIDOR --------------
------------------------------------*/

carregarPacientes();

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});