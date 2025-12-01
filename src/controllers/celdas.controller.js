const service = require("../services/celdas.service");

module.exports = {
    registrar(req, res) {
        service.crearCelda(req.body, (err, result) => {
            if (err) return res.status(400).json({ error: err });
            res.json({ message: "Celda registrada" });
        });
    },

    listar(req, res) {
        service.listar((err, result) => res.json(result));
    },

    actualizar(req, res) {
        service.actualizar(req.params.id, req.body, () => {
            res.json({ message: "Celda actualizada" });
        });
    },

    eliminar(req, res) {
        service.eliminar(req.params.id, () => {
            res.json({ message: "Celda eliminada" });
        });
    }
};
