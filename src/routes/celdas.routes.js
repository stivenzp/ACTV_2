const express = require("express");
const router = express.Router();
const celdasController = require("../controllers/celdas.controller");

// Registrar celda
router.post("/", celdasController.registrar);

// Listar celdas
router.get("/", celdasController.listar);

// Actualizar celda
router.put("/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });
  next();
}, celdasController.actualizar);

// Eliminar celda
router.delete("/:id", (req, res, next) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });
  next();
}, celdasController.eliminar);

module.exports = router;
