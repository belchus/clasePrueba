import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import { hashAndLog } from "dependenciabelshus";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = hashAndLog(password);

  res.send(`
    <h2>Usuario logueado</h2>
    <p><strong>Usuario:</strong> ${username}</p>
    <p><strong>Password hasheada:</strong> ${hashedPassword}</p>
    <p>Revisa tu proyecto para ver la magia!</p>
    <a href="/">Volver</a>
  `);
});

app.listen(8080, () => {
  console.log("Servidor activo en http://localhost:8080");
});