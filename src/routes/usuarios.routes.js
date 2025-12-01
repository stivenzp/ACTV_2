const express = require("express");
const router = express.Router();
const usuariosController = require("../controllers/usuarios.controller");

// Crear usuario
router.post("/", usuariosController.registrar);

// Listar usuarios
router.get("/", usuariosController.listar);

// Actualizar usuario (id en params)
router.put("/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });
  next();
}, usuariosController.actualizar);

// Eliminar usuario
router.delete("/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });
  next();
}, usuariosController.eliminar);

module.exports = router;
