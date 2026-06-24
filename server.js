// Criando Servidor WEB com Express
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Página inicial
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Página Secretarias
app.get("/secretarias", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "secretarias.html"));
});

// Página Médicos
app.get("/medicos", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "medicos.html"));
});

// Página Cadastro Geral
app.get("/cadastros", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "cadastro-gerais.html"));
});

//Página Cadastro Pacientes
app.get("/pacientes", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "pacientes.html"));
});

//Página Cadastro Convenios
app.get("/convenios", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "convenios.html"));
});

//Página Cadastro Produtos
app.get("/produtos", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "produtos.html"));
});

//Página Cadastro Itens Hospitalar
app.get("/itens", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "itens.html"));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});