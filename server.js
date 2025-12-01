const express = require("express");
const app = express();
app.use(express.json());

app.use("/usuarios", require("./src/routes/usuarios.routes"));
app.use("/celdas", require("./src/routes/celdas.routes"));

app.listen(3000, () => console.log("Servidor corriendo en puerto 3000"));
